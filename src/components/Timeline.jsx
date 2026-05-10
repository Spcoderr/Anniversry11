const milestones = [
  {
    year: '2015',
    title: 'Where It All Began',
    desc: 'Two hearts found each other in the most unexpected way. The universe whispered a secret only we could hear — and from that very first moment, nothing was ever the same again.',
    icon: '💫',
    side: 'left',
  },
  {
    year: '2017',
    title: 'First Adventures Together',
    desc: 'Hand in hand, we began exploring the world — every jungle trail a new story, every sunset a new painting. You made every ordinary place feel like paradise.',
    icon: '🌿',
    side: 'right',
  },
  {
    year: '2019',
    title: 'Growing Deeper in Love',
    desc: 'Through every challenge and every joy, we grew stronger together. Love isn\'t just a feeling — it is a choice we make every single day. And I choose you, always.',
    icon: '🌺',
    side: 'left',
  },
  {
    year: '2021',
    title: 'Railway Tracks & Open Skies',
    desc: 'Standing on that railway track together — the world stretching before us, infinite and wild. With you beside me, every unknown road feels like home.',
    icon: '🚂',
    side: 'right',
  },
  {
    year: '2022',
    title: 'Under the Open Sky',
    desc: 'Forests, mountains, city lights — wherever life took us, we walked it together. Your laugh echoing through the trees remains the most beautiful sound I\'ve ever heard.',
    icon: '☀️',
    side: 'left',
  },
  {
    year: '2026',
    title: 'Still Falling For You',
    desc: 'Eleven years later, and you still give me butterflies. Every morning I wake up grateful that you chose me — and every night I fall asleep still falling in love with you.',
    icon: '💖',
    side: 'right',
  },
]

export default function Timeline() {
  return (
    <div className="relative">
      {/* Vertical centre line — hidden on mobile */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block timeline-track"
        style={{ opacity: 0.6 }}
      />

      <div className="flex flex-col gap-10 md:gap-14">
        {milestones.map((m, i) => {
          const isLeft = m.side === 'left'
          return (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-4 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Card */}
              <div className="w-full md:w-[calc(50%-2.5rem)]">
                <div
                  className="glass rounded-2xl p-6 md:p-8"
                  style={{
                    border: '1px solid rgba(196,30,58,.2)',
                    transition: 'transform .5s ease, box-shadow .5s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = isLeft
                      ? 'perspective(900px) rotateY(-5deg) rotateX(2deg)'
                      : 'perspective(900px) rotateY(5deg) rotateX(2deg)'
                    e.currentTarget.style.boxShadow = '0 20px 60px rgba(196,30,58,.3), 0 0 40px rgba(91,45,142,.2)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Year badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{m.icon}</span>
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase"
                      style={{
                        background: 'linear-gradient(135deg, rgba(196,30,58,.25), rgba(91,45,142,.25))',
                        border: '1px solid rgba(196,30,58,.35)',
                        color: '#D4A017',
                        fontFamily: 'Times New Roman, serif',
                        letterSpacing: '0.12em',
                      }}
                    >
                      {m.year}
                    </span>
                  </div>
                  <h3
                    className="text-xl md:text-2xl mb-3 font-bold"
                    style={{
                      fontFamily: 'Times New Roman, serif',
                      fontStyle: 'italic',
                      color: '#FDF6E3',
                    }}
                  >
                    {m.title}
                  </h3>
                  <p
                    className="leading-relaxed text-sm md:text-base"
                    style={{ color: 'rgba(253,246,227,.7)', fontFamily: 'Times New Roman, serif' }}
                  >
                    {m.desc}
                  </p>
                </div>
              </div>

              {/* Centre dot */}
              <div className="hidden md:flex w-20 items-center justify-center flex-shrink-0 z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl heartbeat"
                  style={{
                    background: 'linear-gradient(135deg, #C41E3A, #5B2D8E)',
                    boxShadow: '0 0 25px rgba(196,30,58,.7), 0 0 50px rgba(91,45,142,.4)',
                  }}
                >
                  {m.icon}
                </div>
              </div>

              {/* Spacer */}
              <div className="hidden md:block w-[calc(50%-2.5rem)]" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
