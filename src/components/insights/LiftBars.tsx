import { Footprints } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { Card } from '@/components/ui/Card';
import { INSIGHTS } from '@/data/demo';

const bars: Variants = { hidden: {}, show: { transition: { delayChildren: 0.3, staggerChildren: 0.1 } } };
const grow: Variants = { hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { type: 'spring', duration: 0.9, bounce: 0.3 } } };

/** How much each habit moves the mood: to the right lifts it, to the left lowers it */
export function LiftBars() {
  return (
    <Card className="flex flex-col gap-3.5 p-[18px]">
      <div>
        <h2 className="text-xl leading-tight font-extrabold tracking-[-0.015em]">What lifts your mood</h2>
        <p className="text-[13.5px] text-tx-3">Average mood on days with vs without, this month</p>
      </div>

      {/* Grows once it is scrolled into view */}
      <motion.ul variants={bars} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="flex flex-col gap-3.5">
        {INSIGHTS.lifts.map(({ name, initials, delta, color, soft, ink }) => (
          <li key={name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-[13.5px]">
              <span className="flex items-center gap-2 font-bold">
                <span aria-hidden className="grid size-[30px] shrink-0 place-items-center rounded-full text-xs font-extrabold" style={{ background: soft, color: ink }}>
                  {initials}
                </span>
                {name}
              </span>
              <b style={{ color: ink }}>
                {delta > 0 ? '+' : '−'}
                {Math.abs(delta).toFixed(1)}
              </b>
            </div>
            <div aria-hidden className="relative h-3 rounded-[6px] bg-soft">
              <span className="absolute -inset-y-[3px] left-1/2 w-0.5 -translate-x-1/2 bg-line-2" />
              <motion.span
                variants={grow}
                className="absolute inset-y-0 rounded-[6px]"
                style={{
                  background: color,
                  width: `${(Math.abs(delta) / INSIGHTS.liftsMax) * 50}%`,
                  ...(delta > 0 ? { left: '50%', originX: 0 } : { right: '50%', originX: 1 })
                }}
              />
            </div>
          </li>
        ))}
      </motion.ul>

      <p className="flex items-center gap-2.5 rounded-lg bg-teal-soft px-3.5 py-3 text-[13.5px] text-teal-h">
        <Footprints aria-hidden size={20} className="shrink-0" />
        <span>
          <b>Walk days lean happier.</b> {INSIGHTS.walkTip}
        </span>
      </p>
    </Card>
  );
}
