import {
  type AggregateOptions,
  type ClientSession,
  type ClientSessionOptions,
  type CreateOptions,
  type DeleteResult,
  type HydratedDocument,
  type InsertManyOptions,
  type Model,
  type PipelineStage,
  type ProjectionType,
  type QueryFilter,
  type QueryOptions,
  type SaveOptions,
  type UpdateQuery,
  type UpdateResult,
  mongo,
} from 'mongoose';

export type EntityId = string | mongo.ObjectId;

export interface PaginateOptions<T> {
  page?: number;
  limit?: number;
  session?: ClientSession | null;
  projection?: ProjectionType<T> | null;
  sort?: QueryOptions<T>['sort'];
  populate?: QueryOptions<T>['populate'];
}

export interface UpdateOptions {
  session?: ClientSession | null;
  upsert?: boolean;
  timestamps?: boolean;
  runValidators?: boolean;
}

export interface PaginatedResult<T> {
  documents: HydratedDocument<T>[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

type ReadOptions<T> = QueryOptions<T> & {
  projection?: ProjectionType<T> | null;
};

export abstract class AbstractRepository<T> {
  protected constructor(protected readonly model: Model<T>) {}

  public async create(
    data: Partial<T> & { _id?: mongo.ObjectId },
    options?: SaveOptions,
  ): Promise<HydratedDocument<T>> {
    const document = await new this.model(data).save(options);
    return document as HydratedDocument<T>;
  }

  public async createMany(
    data: Partial<T>[],
    options?: CreateOptions,
  ): Promise<HydratedDocument<T>[]> {
    if (data.length === 0) {
      return [];
    }

    // A session cannot insert several documents in parallel.
    return this.model.create(data as any[], {
      ...options,
      ...(options?.session ? { ordered: true } : {}),
    });
  }

  public async insertMany(
    data: Partial<T>[],
    options?: InsertManyOptions,
  ): Promise<HydratedDocument<T>[]> {
    if (data.length === 0) {
      return [];
    }

    return this.model.insertMany(data as T[], options ?? {});
  }

  public async findById(
    id: EntityId,
    options?: ReadOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    const { projection, ...queryOptions } = options ?? {};
    return this.model.findById(id, projection, queryOptions).exec();
  }

  public async findOne(
    filter: QueryFilter<T>,
    options?: ReadOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    const { projection, ...queryOptions } = options ?? {};
    return this.model.findOne(filter, projection, queryOptions).exec();
  }

  public async find(
    filter: QueryFilter<T> = {},
    options?: ReadOptions<T>,
  ): Promise<HydratedDocument<T>[]> {
    const { projection, ...queryOptions } = options ?? {};
    return this.model.find(filter, projection, queryOptions).exec();
  }

  public async paginate(
    filter: QueryFilter<T> = {},
    options: PaginateOptions<T> = {},
  ): Promise<PaginatedResult<T>> {
    const page = Math.max(options.page ?? 1, 1);
    const limit = Math.max(options.limit ?? 20, 1);
    const skip = (page - 1) * limit;
    const session = options.session ?? undefined;

    const loadDocuments = () =>
      this.model
        .find(filter, options.projection, {
          session,
          sort: options.sort,
          populate: options.populate,
          skip,
          limit,
        })
        .exec();

    const loadTotal = () =>
      this.model.countDocuments(filter, { session }).exec();

    const [documents, total] = session
      ? [await loadDocuments(), await loadTotal()]
      : await Promise.all([loadDocuments(), loadTotal()]);

    const totalPages = Math.ceil(total / limit);

    return {
      documents,
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    };
  }

  public async count(
    filter: QueryFilter<T> = {},
    options?: { session?: ClientSession | null },
  ): Promise<number> {
    return this.model
      .countDocuments(filter, { session: options?.session ?? undefined })
      .exec();
  }

  public async exists(
    filter: QueryFilter<T>,
    options?: { session?: ClientSession | null },
  ): Promise<boolean> {
    const query = this.model.exists(filter);
    if (options?.session) {
      query.session(options.session);
    }

    const result = await query.exec();
    return result != null;
  }

  public async distinct<Key extends string>(
    field: Key,
    filter: QueryFilter<T> = {},
    options?: QueryOptions<T>,
  ) {
    return this.model.distinct(field, filter, options).exec();
  }

  public async aggregate<TResult = unknown>(
    pipeline: PipelineStage[],
    options?: AggregateOptions,
  ): Promise<TResult[]> {
    return this.model.aggregate<TResult>(pipeline, options).exec();
  }

  public async updateById(
    id: EntityId,
    update: UpdateQuery<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model
      .findByIdAndUpdate(id, update, {
        returnDocument: 'after',
        runValidators: true,
        ...options,
      })
      .exec();
  }

  public async updateOne(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: UpdateOptions,
  ): Promise<UpdateResult> {
    return this.model
      .updateOne(filter, update, this.updateOptions(options))
      .exec();
  }

  public async updateMany(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: UpdateOptions,
  ): Promise<UpdateResult> {
    return this.model
      .updateMany(filter, update, this.updateOptions(options))
      .exec();
  }

  public async findOneAndUpdate(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model
      .findOneAndUpdate(filter, update, {
        returnDocument: 'after',
        runValidators: true,
        ...options,
      })
      .exec();
  }

  public async deleteById(
    id: EntityId,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model.findByIdAndDelete(id, options).exec();
  }

  public async deleteOne(
    filter: QueryFilter<T>,
    options?: { session?: ClientSession | null },
  ): Promise<DeleteResult> {
    return this.model
      .deleteOne(filter, { session: options?.session ?? undefined })
      .exec();
  }

  public async deleteMany(
    filter: QueryFilter<T>,
    options?: { session?: ClientSession | null },
  ): Promise<DeleteResult> {
    return this.model
      .deleteMany(filter, { session: options?.session ?? undefined })
      .exec();
  }

  public async findOneAndDelete(
    filter: QueryFilter<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model.findOneAndDelete(filter, options).exec();
  }

  public startSession(options?: ClientSessionOptions): Promise<ClientSession> {
    return this.model.db.startSession(options);
  }

  /**
   * Runs `work` in a transaction on this model's connection.
   * Pass `session` into every repository call that should belong to it.
   * MongoDB may invoke `work` again after a transient error, so keep the
   * callback to database operations.
   */
  public async withTransaction<TResult>(
    work: (session: ClientSession) => Promise<TResult>,
    options?: mongo.TransactionOptions,
  ): Promise<TResult> {
    const session = await this.startSession();

    try {
      return await session.withTransaction(async () => work(session), options);
    } finally {
      await session.endSession();
    }
  }

  private updateOptions(options?: UpdateOptions) {
    return {
      upsert: options?.upsert,
      timestamps: options?.timestamps,
      runValidators: options?.runValidators ?? true,
      session: options?.session ?? undefined,
    };
  }
}