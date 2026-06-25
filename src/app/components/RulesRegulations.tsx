import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';

const sportsData = [
  {
    id: 'cricket',
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1766389088588-21e13679ffa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Two teams of 11 players each.',
      'The game is played on a 22-yard pitch.',
      'Bowlers deliver 6 balls per over.',
      'Batsmen score runs by running between wickets or hitting boundaries.',
      'Teams switch between batting and bowling/fielding innings.'
    ],
    prohibited: [
      'Bowling a "No Ball" (overstepping the crease).',
      'Obstructing the field intentionally.',
      'Tampering with the ball condition.',
      'Dissent against umpire decisions.',
      'Dangerous bowling (beamers).'
    ]
  },
  {
    id: 'football',
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1644353224392-7e532d7b8f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTcxMDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Two teams of 11 players.',
      'Match duration is 90 minutes (two 45-minute halves).',
      'Goal is scored when the whole ball passes the goal line.',
      'Offside rule applies to attacking players.',
      'Throw-ins awarded when ball crosses touchlines.'
    ],
    prohibited: [
      'Touching the ball with hands (except goalkeeper in box).',
      'Serious foul play or violent conduct.',
      'Simulation (diving) to win free kicks.',
      'Disrespectful language towards officials.',
      'Delaying the restart of play.'
    ]
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1585314112030-8a51c7917bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmt8ZW58MXx8fHwxNzY5NzEwNTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Two teams of 5 players on the court.',
      'Points awarded for field goals (2 or 3) and free throws (1).',
      'Dribbling required to move with the ball.',
      '24-second shot clock to attempt a score.',
      'Personal foul limit (usually 5 or 6) before disqualification.'
    ],
    prohibited: [
      'Double dribble (dribbling, stopping, then dribbling again).',
      'Traveling (taking steps without dribbling).',
      'Goaltending (blocking a shot on its downward flight).',
      'Backcourt violation.',
      'Technical fouls for unsportsmanlike conduct.'
    ]
  },
  {
    id: 'tennis',
    name: 'Tennis',
    image: 'https://images.unsplash.com/photo-1661474973381-130596c650c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwbGF5ZXIlMjBhY3Rpb24lMjBzaG90JTIwZGFya3xlbnwxfHx8fDE3Njk3MTA1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Points scored: 15, 30, 40, Game.',
      'Serve must land in the diagonally opposite service box.',
      'Ball must be returned before it bounces twice.',
      'Players swap ends every odd game.',
      'Deuce rule requires winning by two consecutive points.'
    ],
    prohibited: [
      'Touching the net while the ball is in play.',
      'Double bounce (hitting the ball after two bounces).',
      'Foot fault while serving.',
      'Hindering the opponent deliberately.',
      'Coaching during a match (in some tournaments).'
    ]
  },
  {
    id: 'golf',
    name: 'Golf',
    image: 'https://images.unsplash.com/photo-1662196992613-fc005f1f1869?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwcGxheWVyJTIwbmVvbiUyMGRhcmslMjBhY3Rpb258ZW58MXx8fHwxNzY5Nzk3NjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Play the ball as it lies.',
      'Complete each hole in the fewest strokes.',
      'Order of play is determined by who is furthest from hole.',
      'Lost ball penalty is stroke and distance.',
      'Maximum of 14 clubs in the bag.'
    ],
    prohibited: [
      'Improving the lie of the ball.',
      'Grounding the club in a hazard.',
      'Hitting the wrong ball.',
      'Undue delay of play.',
      'Practicing on the course during a round.'
    ]
  },
  {
    id: 'baseball',
    name: 'Baseball',
    image: 'https://images.unsplash.com/photo-1763449448560-ffd1d982e96d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      '9 innings per game.',
      '3 outs per half-inning.',
      'Strike zone defined by batter\'s stance.',
      'Force outs at bases.',
      'Tagging up required on fly balls.'
    ],
    prohibited: [
      'Balks by the pitcher.',
      'Interference with fielders.',
      'Obstruction of baserunners.',
      'Doctoring the baseball.',
      'Charging the mound.'
    ]
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    image: 'https://images.unsplash.com/photo-1569196272637-2a7d9b21119e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwcGxheWVyJTIwbmVvbiUyMGRhcmslMjBhY3Rpb258ZW58MXx8fHwxNzY5Nzk3NjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Maximum of 3 hits per side.',
      'Serve must go over the net without touching antenna.',
      'Rotation of players is clockwise.',
      'Points scored on every rally (Rally Scoring).',
      'Libero has restricted actions (no attacks).'
    ],
    prohibited: [
      'Double hit (contacting ball twice in succession).',
      'Lift/Carry (prolonged contact).',
      'Touching the net.',
      'Stepping over the center line.',
      'Back row attack inside the 3m line.'
    ]
  },
  {
    id: 'swimming',
    name: 'Swimming',
    image: 'https://images.unsplash.com/photo-1753728501851-b1a35b48d7a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2ltbWVyJTIwdW5kZXJ3YXRlciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTc5NzYwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Must touch the wall at each turn.',
      'Specific stroke techniques must be maintained.',
      'Start on the buzzer/gun.',
      'Stay in assigned lane.',
      'Surface restrictions (15m underwater limit).'
    ],
    prohibited: [
      'False start (moving before signal).',
      'Using lane ropes for propulsion.',
      'Incorrect stroke cycle.',
      'Non-simultaneous touch (Breast/Fly).',
      'Interfering with other swimmers.'
    ]
  },
  {
    id: 'athletics',
    name: 'Athletics',
    image: 'https://images.unsplash.com/photo-1557994758-44f384fed71e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcnVubmluZyUyMHRyYWNrJTIwZGFyayUyMG5lb258ZW58MXx8fHwxNzY5Nzk3NjE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Start from blocks for sprints.',
      'Pass baton within exchange zone (Relays).',
      'Jump from behind the takeoff board/line.',
      'Stay in lane for designated distance.',
      'Clear hurdles without manual displacement.'
    ],
    prohibited: [
      'False start (immediate disqualification).',
      'Lane infringement.',
      'Pacing by non-participants.',
      'Doping violations.',
      'Improper equipment/shoes.'
    ]
  },
  {
    id: 'boxing',
    name: 'Boxing',
    image: 'https://images.unsplash.com/photo-1762336219284-a0a5488342a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBtYXRjaCUyMGRhcmslMjBuZW9ufGVufDF8fHx8MTc2OTc5NzYxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Match divided into 3-minute rounds.',
      'Knockdown requires opponent to neutral corner.',
      '10-count for knockout.',
      'Points for clean hits allowed.',
      'Referee can stop fight for safety.'
    ],
    prohibited: [
      'Hitting below the belt.',
      'Hitting opponent when down.',
      'Striking with head, shoulder, or elbow.',
      'Hitting the back of the head (Rabbit punch).',
      'Holding or wrestling.'
    ]
  },
  {
    id: 'martial-arts',
    name: 'Martial Arts',
    image: 'https://images.unsplash.com/photo-1746960836110-18b23375651c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ0aWFsJTIwYXJ0cyUyMGZpZ2h0ZXIlMjBuZW9uJTIwZGFya3xlbnwxfHx8fDE3Njk3OTc2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Points for strikes, takedowns, and control.',
      'Weight classes strictly enforced.',
      'Matches have timed rounds.',
      'Submission taps end match immediately.',
      'Protective gear requirements.'
    ],
    prohibited: [
      'Eye gouging.',
      'Groin strikes.',
      'Striking the spine.',
      'Small joint manipulation.',
      'Biting or spitting.'
    ]
  },
  {
    id: 'hockey',
    name: 'Hockey',
    image: 'https://images.unsplash.com/photo-1618902345120-77758161d808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWVsZCUyMGhvY2tleSUyMHBsYXllciUyMG5lb24lMjBkYXJrfGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Goals must be scored from inside shooting circle.',
      'Only flat side of stick can be used.',
      'No obstruction of players.',
      'Free hits for fouls.',
      'Penalty corners for defense fouls in circle.'
    ],
    prohibited: [
      'Using feet to play ball (except goalie).',
      'Raising stick above shoulder (dangerous play).',
      'Third-party obstruction.',
      'Stick tackling.',
      'Playing without a mouthguard.'
    ]
  },
  {
    id: 'rugby',
    name: 'Rugby',
    image: 'https://images.unsplash.com/photo-1644490966533-3940711766df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWdieSUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Ball must be passed backwards.',
      'Tackle must be below shoulders.',
      'Try scored by grounding ball in end zone.',
      'Scrum restarts play after minor infringements.',
      'Lineout restarts play from touch.'
    ],
    prohibited: [
      'Forward pass.',
      'High tackle (above shoulders).',
      'Tackling a player without the ball.',
      'Collapsing the scrum.',
      'Knock-on (dropping ball forward).'
    ]
  },
  {
    id: 'badminton',
    name: 'Badminton',
    image: 'https://images.unsplash.com/photo-1762278804729-13d330fad71a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWRtaW50b24lMjBwbGF5ZXIlMjBuZW9uJTIwZGFyayUyMGFjdGlvbnxlbnwxfHx8fDE3Njk3OTc2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Serve must be underarm and below waist.',
      'Points scored on every rally.',
      'Winning a game requires 21 points.',
      'Court boundaries change for singles/doubles.',
      'Service court is diagonal.'
    ],
    prohibited: [
      'Touching the net with racket or body.',
      'Shuttlecock hitting the ceiling.',
      'Double hit.',
      'Distracting opponent during serve.',
      'Serve from wrong court.'
    ]
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    image: 'https://images.unsplash.com/photo-1768885511861-2066fa2b1f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZSUyMHRlbm5pcyUyMHBsYXllciUyMG5lb24lMjBkYXJrJTIwYWN0aW9ufGVufDF8fHx8MTc2OTc5NzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rules: [
      'Serve must bounce on both sides.',
      'Games played to 11 points.',
      'Must win by 2 points.',
      'Services alternate every 2 points.',
      'Let serve is replayed.'
    ],
    prohibited: [
      'Hiding the ball during serve.',
      'Touching the table with free hand.',
      'Volleying the ball (hitting before bounce).',
      'Moving the table.',
      'Excessive shouting.'
    ]
  }
];

export function RulesRegulations() {
  const [selectedSport, setSelectedSport] = useState<typeof sportsData[0] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSports = sportsData.filter(sport => 
    sport.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#39FF14]/20 pb-4">
        <div className="flex items-center gap-4">
          {selectedSport && (
            <button 
              onClick={() => setSelectedSport(null)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="text-white" size={24} />
            </button>
          )}
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              {selectedSport ? selectedSport.name : 'Rules & Regulations'}
            </h1>
            <p className="text-gray-400 text-sm">
              {selectedSport ? 'Official Handbook & Guidelines' : 'Select a sport to view official rules'}
            </p>
          </div>
        </div>

        {!selectedSport && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search regulations..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#121212] border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#39FF14] w-full md:w-64"
            />
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!selectedSport ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-2"
          >
            {filteredSports.map((sport, index) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedSport(sport)}
                className="group flex items-center justify-between p-4 bg-[#121212] rounded-xl border border-transparent hover:border-[#39FF14]/50 cursor-pointer transition-all hover:bg-[#1A1A1A]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-800 group-hover:border-[#39FF14] transition-colors">
                    <img src={sport.image} alt={sport.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-lg font-medium text-white group-hover:text-[#39FF14] transition-colors">{sport.name}</span>
                </div>
                <ChevronRight className="text-gray-600 group-hover:text-[#39FF14] transition-colors" size={20} />
              </motion.div>
            ))}
            
            {filteredSports.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Search size={48} className="mb-4 opacity-50" />
                <p>No sports found matching "{searchTerm}"</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Visual Column */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-[#39FF14]/20 shadow-[0_0_20px_rgba(57,255,20,0.1)] relative aspect-[3/4] lg:aspect-auto lg:h-[400px]">
                <img 
                  src={selectedSport.image} 
                  alt={selectedSport.name} 
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h2 className="text-3xl font-black text-white italic tracking-wider uppercase">{selectedSport.name}</h2>
                  <div className="h-1 w-16 bg-[#39FF14] mt-2" />
                </div>
              </div>
            </div>

            {/* Rules Content */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#121212] rounded-2xl p-6 border border-[#39FF14]/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-[#39FF14]" size={24} />
                  Key Rules
                </h3>
                <ul className="space-y-3">
                  {selectedSport.rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39FF14] mt-2 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#121212] rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <AlertTriangle className="text-red-500" size={24} />
                  Prohibited Actions
                </h3>
                <ul className="space-y-3">
                  {selectedSport.prohibited.map((action, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
