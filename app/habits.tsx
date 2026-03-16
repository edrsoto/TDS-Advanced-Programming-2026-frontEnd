import { useSelector, useDispatch } from "react-redux";
import { markAsDoneThunk } from "@/features/habitSlice";
import { RootState, AppDispatch } from "../Redux/store";
import { fetchHabitsThunk } from "@/features/habitSlice";

type Habit = {
    _id: string;
    title: string;
    description: string;
    createdAt: string;
    days: number;
    lastDone: Date;
    lastUpdate: Date;
}

type HabitsProps = {
    habits: Habit[];    
}

const handleMarkAsDone = (dispatch: AppDispatch, habitId: string) => {
    dispatch(markAsDoneThunk(habitId));
    dispatch(fetchHabitsThunk());
}

export default function Habits({habits}: HabitsProps) {
    const dispatch = useDispatch<AppDispatch>();
    const status = useSelector((state: RootState) => state.habits.status);
    const error = useSelector((state: RootState) => state.habits.error);

    const calculateProgress = (days: number): number => {
        return Math.min((days / 66) * 100, 100);
    };

    return (
        <div className="w-full max-w-md p-4 bg-white rounded-lg shadow-md mt-8">
            <h1 className="text-2xl font-bold mb-4 text-black">Habits</h1>
            <ul className="space-y-4">
            {habits.map((habit:Habit) => (
                    <li className="flex items-center justify-between gap-4" key={habit._id}>
                        <span className="text-black flex-1">{habit.title}</span>
                        <progress value={calculateProgress(habit.days)} max="100" className="w-24"></progress>
                        <button className="bg-blue-500 text-white text-sm px-2 py-1 rounded whitespace-nowrap" onClick={() => handleMarkAsDone(dispatch, habit._id)}>{status[habit._id] === "Loading" ? "Processing..." : "Mark as done"}</button>
                        {status[habit._id] === "failed" && <p className="text-red-500 text-sm">{error[habit._id]}</p>}
                        {status[habit._id] === "success" && <p className="text-green-500 text-sm">Already marked as done</p>}
                    </li>
                ))}
            </ul>
        </div>
    );
}