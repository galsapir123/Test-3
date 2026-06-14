export interface Meeting {
    meeting_id?: number;
    team_id: number;
    start_datetime: string;
    end_datetime: string;
    description: string;
    room_name: string;
}