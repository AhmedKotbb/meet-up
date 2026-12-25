import { AbstractRepository } from "../abstract-repository";
import { Meeting, MeetingModel } from "./meeting.schema";

export class MeetingRepository extends AbstractRepository<Meeting> {
  private static instance: MeetingRepository;

  private constructor() {
    super(MeetingModel);
  }

  public static getInstance(): MeetingRepository {
    if (!MeetingRepository.instance) {
      MeetingRepository.instance = new MeetingRepository();
    }
    return MeetingRepository.instance;
  }
}
