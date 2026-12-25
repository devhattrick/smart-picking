import { demoUsers } from '../data/mockData';
import type { User } from '../types';

interface LoginProps {
  onSelectUser: (user: User) => void;
}

export default function Login({ onSelectUser }: LoginProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans">
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary-600 mb-2">Smart Picking Demo</h1>
          <p className="text-gray-500 text-sm">เลือกบทบาทเพื่อทดลองใช้งานด้วยข้อมูลจำลอง ไม่ต้องใช้รหัสผ่าน</p>
        </div>

        <div className="space-y-3">
          {demoUsers.map(user => (
            <button
              key={user.role}
              type="button"
              onClick={() => onSelectUser(user)}
              className="w-full bg-primary-600 text-white py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-md"
            >
              ทดลองเป็น{user.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
