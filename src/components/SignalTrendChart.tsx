import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
export function SignalTrendChart({ data }: { data: number[] }) {
  return (
    <div
      role="img"
      aria-label={'Scripted seven-day trend: ' + data.join(', ')}
      style={{ height: 145, minWidth: 0 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data.map((signal, i) => ({ day: 'D' + (i + 1), signal }))}
          margin={{ left: -22, right: 10, top: 10, bottom: 0 }}
        >
          <CartesianGrid stroke="#e0e9e5" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={11} />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            tickLine={false}
            axisLine={false}
            fontSize={11}
          />
          <Area
            dataKey="signal"
            type="monotone"
            isAnimationActive={false}
            stroke="#087074"
            fill="#d4eae2"
            strokeWidth={2.5}
            dot={{ r: 3, fill: '#075b60' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
