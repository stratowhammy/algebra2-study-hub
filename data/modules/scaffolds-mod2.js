// Algebra 1 Scaffolded Questions (Level 2 Medium Bridge & Level 1 Easy Foundation)
// Paired 1-to-1 with Module 2 Diagnostic Questions q1..q15

export const MOD2_SCAFFOLDS = {
  q1: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Multi-Step Linear Equations',
      prompt: 'Solve for <span class="math">x</span>: <span class="math">3(x - 4) + 2 = 17</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = 5</span>' },
        { id: 'B', html: '<span class="math">x = 7</span>' },
        { id: 'C', html: '<span class="math">x = 9</span>' },
        { id: 'D', html: '<span class="math">x = -9</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Did you do 3x - 4 + 2 = 17? Remember 3 must also multiply -4 to give -12.',
        B: 'Check your constants: -12 + 2 = -10, and 17 + 10 = 27 (27 ÷ 3 = 9, not 7).',
        C: 'Correct! 3x - 12 + 2 = 17 -> 3x - 10 = 17 -> 3x = 27 -> x = 9.',
        D: 'Adding 10 to 17 gives +27, so x is positive +9.'
      },
      explain: 'Distribute 3 to get 3x - 12 + 2 = 17, combine -12 + 2 = -10, add 10 to get 3x = 27, then divide by 3: x = 9.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Distributing a Negative Coefficient',
      prompt: 'Distribute and simplify: <span class="math">-2(x + 5)</span>.',
      options: [
        { id: 'A', html: '<span class="math">-2x + 5</span>' },
        { id: 'B', html: '<span class="math">-2x + 10</span>' },
        { id: 'C', html: '<span class="math">-2x - 10</span>' },
        { id: 'D', html: '<span class="math">2x - 10</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Multiply -2 by BOTH terms inside parentheses, including +5.',
        B: 'Negative times positive is negative: (-2)(+5) = -10, not +10.',
        C: 'Correct! (-2)(x) + (-2)(5) = -2x - 10.',
        D: '-2 times positive x is -2x, not +2x.'
      },
      explain: 'Multiply -2 by each term inside: -2·x = -2x and -2·5 = -10, giving -2x - 10.'
    }
  },

  q2: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Solving Linear Inequalities with Negatives',
      prompt: 'Solve the inequality: <span class="math">-3x + 4 &lt; 16</span>.',
      options: [
        { id: 'A', html: '<span class="math">x &lt; -4</span>' },
        { id: 'B', html: '<span class="math">x &gt; -4</span>' },
        { id: 'C', html: '<span class="math">x &gt; 4</span>' },
        { id: 'D', html: '<span class="math">x &lt; 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You forgot to flip < to > when dividing both sides by -3!',
        B: 'Correct! Subtract 4 -> -3x < 12, then divide by -3 and flip < to >: x > -4.',
        C: '12 ÷ (-3) = -4, not +4.',
        D: 'Check both sign division (12 ÷ -3 = -4) and flipping the inequality symbol.'
      },
      explain: '-3x < 12. Dividing both sides by negative -3 reverses the sign: x > -4.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Inequality Sign Flip Rule',
      prompt: 'When solving <span class="math">-4x &ge; 20</span>, what must you do to the <span class="math">&ge;</span> sign in the final step?',
      options: [
        { id: 'A', html: 'Keep it as <span class="math">&ge;</span> because 20 is positive' },
        { id: 'B', html: 'Flip it to <span class="math">&le;</span> because you divide by <span class="math">-4</span>' },
        { id: 'C', html: 'Change it to <span class="math">=</span>' },
        { id: 'D', html: 'Change it to <span class="math">&gt;</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'What matters is the sign of the number you multiply or divide BOTH sides by (-4 is negative!).',
        B: 'Correct! Multiplying or dividing an inequality by a negative number flips the inequality direction.',
        C: 'Do not drop the inequality relationship unless checking boundary values.',
        D: '≥ flips to ≤ (keeping the "or equal to" bar).'
      },
      explain: 'Rule: whenever you multiply or divide both sides of an inequality by a negative number, reverse the inequality symbol.'
    }
  },

  q3: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Solving Literal Equations',
      prompt: 'Solve the literal equation <span class="math">V = 3h</span> for <span class="math">h</span>.',
      options: [
        { id: 'A', html: '<span class="math">h = 3V</span>' },
        { id: 'B', html: '<span class="math">h = V - 3</span>' },
        { id: 'C', html: '<span class="math">h = <span class="frac"><span>V</span><span>3</span></span></span>' },
        { id: 'D', html: '<span class="math">h = <span class="frac"><span>3</span><span>V</span></span></span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'Multiplying by 3 gives 3V = 9h instead of isolating h.',
        B: '3 is multiplied by h, not added to h, so use division instead of subtraction.',
        C: 'Correct! Undo multiplication by 3 by dividing both sides by 3: h = V/3.',
        D: 'V stays in the numerator when dividing both sides by 3.'
      },
      explain: 'Since 3 multiplies h, divide both sides by 3 to isolate h: h = V / 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Evaluating Fractional Coefficients',
      prompt: 'Evaluate <span class="math"><span class="frac"><span>1</span><span>3</span></span> &middot; 3<sup>2</sup></span>.',
      options: [
        { id: 'A', html: '<span class="math">1</span>' },
        { id: 'B', html: '<span class="math">2</span>' },
        { id: 'C', html: '<span class="math">3</span>' },
        { id: 'D', html: '<span class="math">9</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '3² is 9, not 3, so (1/3) · 9 = 3, not 1.',
        B: 'Remember 3² means 3 × 3 = 9, not 3 × 2 = 6.',
        C: 'Correct! 3² = 9, and (1/3) of 9 is 3.',
        D: 'Don’t forget to multiply by 1/3 after squaring 3.'
      },
      explain: 'Order of operations: evaluate exponent 3² = 9 first, then multiply (1/3) × 9 = 3.'
    }
  },

  q4: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Isolating Absolute Value Expressions',
      prompt: 'What is the first equation you get after isolating <span class="math">|x - 3|</span> in <span class="math">2|x - 3| + 4 = 14</span>?',
      options: [
        { id: 'A', html: '<span class="math">|x - 3| = 5</span>' },
        { id: 'B', html: '<span class="math">|x - 3| = 10</span>' },
        { id: 'C', html: '<span class="math">|2x - 6| = 14</span>' },
        { id: 'D', html: '<span class="math">|x - 3| = 9</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Subtract 4 to get 2|x - 3| = 10, then divide both sides by 2 -> |x - 3| = 5.',
        B: 'You subtracted 4 correctly, but still need to divide both sides by the coefficient 2.',
        C: 'Isolate the absolute value bars first before splitting into positive/negative cases.',
        D: 'Wait: divide 10 by 2 after subtracting 4 (14 - 4 = 10, 10 ÷ 2 = 5).'
      },
      explain: 'Treat |x - 3| like a single block: subtract 4 -> 2|x - 3| = 10, then divide by 2 -> |x - 3| = 5.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Splitting |u| = k into Two Cases',
      prompt: 'How many and which values satisfy <span class="math">|x| = 7</span>?',
      options: [
        { id: 'A', html: 'Only <span class="math">x = 7</span>' },
        { id: 'B', html: '<span class="math">x = 7</span> or <span class="math">x = -7</span>' },
        { id: 'C', html: 'No solution' },
        { id: 'D', html: 'Only <span class="math">x = -7</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Don’t forget negative 7 is also 7 units away from 0: |-7| = 7.',
        B: 'Correct! Both 7 and -7 have a distance of 7 from zero on the number line.',
        C: '|x| = k only has no solution when k is negative (like |x| = -7).',
        D: 'Positive 7 also satisfies |7| = 7.'
      },
      explain: 'Absolute value equations |x| = 7 split into two cases: x = +7 and x = -7.'
    }
  },

  q5: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Rewriting |u| ≤ k as a Compound Inequality',
      prompt: 'Which compound inequality is equivalent to <span class="math">|u| &le; 4</span>?',
      options: [
        { id: 'A', html: '<span class="math">-4 &le; u &le; 4</span>' },
        { id: 'B', html: '<span class="math">u &le; -4</span> OR <span class="math">u &ge; 4</span>' },
        { id: 'C', html: '<span class="math">0 &le; u &le; 4</span>' },
        { id: 'D', html: '<span class="math">u &le; 4</span> only' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Distance ≤ 4 means u is trapped between -4 and +4 ("less thAND"): -4 ≤ u ≤ 4.',
        B: 'That describes |u| ≥ 4 (outside -4 and 4), not |u| ≤ 4.',
        C: 'Negative values like u = -2 also have |-2| = 2 ≤ 4!',
        D: 'If u = -10, u ≤ 4 is true, yet |-10| = 10 is NOT ≤ 4.'
      },
      explain: '"Less thAND" (|u| ≤ 4) forms a single bounded interval between -4 and +4: -4 ≤ u ≤ 4.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Two-Step Linear Inequality',
      prompt: 'Solve for <span class="math">x</span>: <span class="math">2x - 6 &le; 4</span>.',
      options: [
        { id: 'A', html: '<span class="math">x &le; -1</span>' },
        { id: 'B', html: '<span class="math">x &le; 5</span>' },
        { id: 'C', html: '<span class="math">x &ge; 5</span>' },
        { id: 'D', html: '<span class="math">x &le; 10</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Add 6 to both sides (4 + 6 = 10), don’t subtract 6 from 4.',
        B: 'Correct! Add 6 -> 2x ≤ 10, then divide by +2 -> x ≤ 5.',
        C: 'Dividing by positive +2 keeps ≤ the same direction.',
        D: 'Remember to divide 10 by 2 as the final step.'
      },
      explain: 'Add 6 to both sides to get 2x ≤ 10, then divide by 2 to get x ≤ 5.'
    }
  },

  q6: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Clearing Fractions in Equations',
      prompt: 'Multiply every term of <span class="math">y = <span class="frac"><span>3</span><span>4</span></span>x + 2</span> by <span class="math">4</span> to eliminate the fraction.',
      options: [
        { id: 'A', html: '<span class="math">4y = 3x + 2</span>' },
        { id: 'B', html: '<span class="math">4y = 3x + 8</span>' },
        { id: 'C', html: '<span class="math">y = 3x + 8</span>' },
        { id: 'D', html: '<span class="math">4y = 12x + 8</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Don’t forget to multiply +2 by 4 as well: 4 · 2 = 8.',
        B: 'Correct! 4(y) = 4(3/4 x) + 4(2) simplifies cleanly to 4y = 3x + 8.',
        C: 'You must also multiply y on the left side by 4.',
        D: 'When multiplying (3/4)x by 4, the 4s cancel to leave 3x, not 12x.'
      },
      explain: 'Multiply EVERY term on both sides by the denominator 4: 4y = 3x + 8.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Recognizing Standard Form Ax + By = C',
      prompt: 'Which linear equation is written in integer <strong>Standard Form</strong> (<span class="math">Ax + By = C</span>, with <span class="math">A &ge; 0</span>)?',
      options: [
        { id: 'A', html: '<span class="math">y = 2x - 5</span>' },
        { id: 'B', html: '<span class="math">3x + 2y = 12</span>' },
        { id: 'C', html: '<span class="math">-2x + 5y = 10</span>' },
        { id: 'D', html: '<span class="math"><span class="frac"><span>1</span><span>2</span></span>x + y = 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'y = 2x - 5 is slope-intercept form (y = mx + b).',
        B: 'Correct! Both x and y are on the left with integer coefficients and A = 3 ≥ 0.',
        C: 'Standard convention avoids a negative leading coefficient A (multiply by -1 to get 2x - 5y = -10).',
        D: 'Integer Standard Form clears all fractions (no 1/2 allowed).'
      },
      explain: 'Standard Form places x and y together on the left using integers with a non-negative leading coefficient: 3x + 2y = 12.'
    }
  },

  q7: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Isolating y into Slope-Intercept Form',
      prompt: 'Rewrite <span class="math">2x + y = 9</span> in slope-intercept form (<span class="math">y = mx + b</span>).',
      options: [
        { id: 'A', html: '<span class="math">y = 2x + 9</span>' },
        { id: 'B', html: '<span class="math">y = -2x + 9</span>' },
        { id: 'C', html: '<span class="math">y = -2x - 9</span>' },
        { id: 'D', html: '<span class="math">y = 9x - 2</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Subtract 2x from both sides so its sign changes to -2x.',
        B: 'Correct! Subtracting 2x gives y = -2x + 9.',
        C: '+9 stayed on the right side, so its sign stays +9.',
        D: 'Keep x attached to its coefficient -2, not 9.'
      },
      explain: 'Subtract 2x from both sides to isolate y: y = -2x + 9.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Reading Slope and y-Intercept from y = mx + b',
      prompt: 'For <span class="math">y = 4x - 7</span>, identify the slope <span class="math">m</span> and y-intercept <span class="math">b</span>.',
      options: [
        { id: 'A', html: '<span class="math">m = 4, b = 7</span>' },
        { id: 'B', html: '<span class="math">m = 4, b = -7</span>' },
        { id: 'C', html: '<span class="math">m = -7, b = 4</span>' },
        { id: 'D', html: '<span class="math">m = 4x, b = -7</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Keep the minus sign with the y-intercept: b = -7.',
        B: 'Correct! In y = mx + b, m is the coefficient of x (4) and b is the constant (-7).',
        C: 'You swapped slope m and y-intercept b.',
        D: 'Slope is just the number 4 in front of x, without including the variable x.'
      },
      explain: 'Match y = 4x + (-7) to y = mx + b: slope m = 4 and y-intercept b = -7.'
    }
  },

  q8: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Calculating Slope Between Two Points',
      prompt: 'Find the slope of the line passing through <span class="math">(1, 4)</span> and <span class="math">(3, 10)</span>.',
      options: [
        { id: 'A', html: '<span class="math"><span class="frac"><span>1</span><span>3</span></span></span>' },
        { id: 'B', html: '<span class="math">3</span>' },
        { id: 'C', html: '<span class="math">6</span>' },
        { id: 'D', html: '<span class="math">2</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Be careful: slope is (change in y)/(change in x), not (change in x)/(change in y)!',
        B: 'Correct! m = (10 - 4)/(3 - 1) = 6/2 = 3.',
        C: '6 is only the rise (10 - 4); remember to divide by the run (3 - 1 = 2).',
        D: '2 is the run (3 - 1), not the slope rise/run.'
      },
      explain: 'Use m = (y₂ - y₁)/(x₂ - x₁) = (10 - 4)/(3 - 1) = 6 / 2 = 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Slope Formula',
      prompt: 'Which formula correctly computes the slope <span class="math">m</span> between <span class="math">(x<sub>1</sub>, y<sub>1</sub>)</span> and <span class="math">(x<sub>2</sub>, y<sub>2</sub>)</span>?',
      options: [
        { id: 'A', html: '<span class="math"><span class="frac"><span>x<sub>2</sub> - x<sub>1</sub></span><span>y<sub>2</sub> - y<sub>1</sub></span></span></span>' },
        { id: 'B', html: '<span class="math"><span class="frac"><span>y<sub>2</sub> - y<sub>1</sub></span><span>x<sub>2</sub> - x<sub>1</sub></span></span></span>' },
        { id: 'C', html: '<span class="math"><span class="frac"><span>y<sub>2</sub> + y<sub>1</sub></span><span>x<sub>2</sub> + x<sub>1</sub></span></span></span>' },
        { id: 'D', html: '<span class="math">(y<sub>2</sub> - y<sub>1</sub>)(x<sub>2</sub> - x<sub>1</sub>)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'That is run/rise (upside down). Slope is always rise (y) over run (x).',
        B: 'Correct! Slope = vertical rise (y₂ - y₁) divided by horizontal run (x₂ - x₁).',
        C: 'Slope uses differences (subtraction), not sums.',
        D: 'Slope divides rise by run rather than multiplying them.'
      },
      explain: 'Slope equals Rise over Run: m = (y₂ - y₁) / (x₂ - x₁).'
    }
  },

  q9: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Rate of Change from Word Data',
      prompt: 'A cyclist is <span class="math">40</span> miles from home after <span class="math">1</span> hour and <span class="math">100</span> miles from home after <span class="math">4</span> hours at constant speed. What is the cyclist’s speed?',
      options: [
        { id: 'A', html: '<span class="math">15 mph</span>' },
        { id: 'B', html: '<span class="math">20 mph</span>' },
        { id: 'C', html: '<span class="math">30 mph</span>' },
        { id: 'D', html: '<span class="math">60 mph</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '100 ÷ 4 = 25 (doesn’t subtract initial 40 miles), or check (100 - 40)/(4 - 1).',
        B: 'Correct! (100 - 40) miles / (4 - 1) hours = 60 / 3 = 20 mph.',
        C: 'Divide 60 miles by 3 elapsed hours (4 - 1 = 3), not 2 hours.',
        D: '60 miles is the total distance gained in 3 hours; divide by 3 hours to get speed per hour.'
      },
      explain: 'Speed is the rate of change: (100 - 40) / (4 - 1) = 60 / 3 = 20 miles per hour.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Evaluating a Linear Word Model',
      prompt: 'Distance from home is modeled by <span class="math">d = 60t + 10</span> (<span class="math">t</span> in hours). What is the distance at <span class="math">t = 2</span> hours?',
      options: [
        { id: 'A', html: '<span class="math">70</span> miles' },
        { id: 'B', html: '<span class="math">120</span> miles' },
        { id: 'C', html: '<span class="math">130</span> miles' },
        { id: 'D', html: '<span class="math">140</span> miles' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: 'That uses t = 1 instead of t = 2 (60(1) + 10 = 70).',
        B: 'Don’t forget to add the starting distance +10 miles.',
        C: 'Correct! 60(2) + 10 = 120 + 10 = 130 miles.',
        D: 'Multiply 60 × 2 first before adding 10, rather than (60 + 10) × 2.'
      },
      explain: 'Substitute t = 2 into d = 60t + 10: d = 60(2) + 10 = 120 + 10 = 130.'
    }
  },

  q10: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Writing Point-Slope Form',
      prompt: 'Write the point-slope equation <span class="math">y - y<sub>1</sub> = m(x - x<sub>1</sub>)</span> for a line with slope <span class="math">2</span> passing through <span class="math">(4, -1)</span>.',
      options: [
        { id: 'A', html: '<span class="math">y - 1 = 2(x - 4)</span>' },
        { id: 'B', html: '<span class="math">y + 1 = 2(x - 4)</span>' },
        { id: 'C', html: '<span class="math">y - 4 = 2(x + 1)</span>' },
        { id: 'D', html: '<span class="math">y + 1 = 2(x + 4)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Subtracting negative y₁ = -1 gives y - (-1) = y + 1, not y - 1.',
        B: 'Correct! y - (-1) = 2(x - 4) simplifies to y + 1 = 2(x - 4).',
        C: 'Be careful not to swap x₁ = 4 and y₁ = -1.',
        D: 'Since x₁ = +4, x - 4 stays subtraction.'
      },
      explain: 'Plug x₁ = 4, y₁ = -1, m = 2 into y - y₁ = m(x - x₁): y - (-1) = 2(x - 4) -> y + 1 = 2(x - 4).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Subtracting a Negative Coordinate',
      prompt: 'When substituting <span class="math">x<sub>1</sub> = -5</span> into <span class="math">(x - x<sub>1</sub>)</span>, how does <span class="math">x - (-5)</span> simplify?',
      options: [
        { id: 'A', html: '<span class="math">x - 5</span>' },
        { id: 'B', html: '<span class="math">x + 5</span>' },
        { id: 'C', html: '<span class="math">-5x</span>' },
        { id: 'D', html: '<span class="math">5 - x</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Subtracting a negative flips to addition, so it does not stay x - 5.',
        B: 'Correct! Two minus signs together (- (-5)) become +5 -> x + 5.',
        C: 'Subtraction does not become multiplication.',
        D: 'x stays first and positive: x + 5.'
      },
      explain: 'Subtracting a negative is the same as adding: x - (-5) = x + 5.'
    }
  },

  q11: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Parallel Lines and System Solutions',
      prompt: 'Consider the system <span class="math">y = 3x + 1</span> and <span class="math">y = 3x - 4</span>. How many solutions does it have?',
      options: [
        { id: 'A', html: 'One solution because both have slope <span class="math">3</span>' },
        { id: 'B', html: 'No solutions because the lines are parallel and never meet' },
        { id: 'C', html: 'Infinitely many solutions' },
        { id: 'D', html: 'Two solutions at the y-intercepts' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Same slope with DIFFERENT y-intercepts creates parallel lines that never intersect.',
        B: 'Correct! Both lines have slope 3 (parallel) but different y-intercepts (+1 vs -4), so they never cross -> no solution.',
        C: 'Infinitely many solutions happen only when both slope AND y-intercept are identical (same line).',
        D: 'Straight lines never intersect each other at two points unless they are the exact same line.'
      },
      explain: 'Same slope (3) + different y-intercepts (1 ≠ -4) = parallel lines = no intersection = 0 solutions.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Graphical Meaning of System Solutions',
      prompt: 'On a graph, what represents the solution to a system of two linear equations?',
      options: [
        { id: 'A', html: 'The x-intercepts of both lines' },
        { id: 'B', html: 'The point <span class="math">(x, y)</span> where the two lines intersect' },
        { id: 'C', html: 'The y-intercept of the steeper line' },
        { id: 'D', html: 'The midpoint between the axes' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'x-intercepts satisfy y = 0 for one line, not necessarily the other line.',
        B: 'Correct! Any point where both lines cross satisfies BOTH equations simultaneously.',
        C: 'A y-intercept belongs to one line unless both happen to cross there.',
        D: 'A solution must lie on both lines, i.e. their intersection.'
      },
      explain: 'A point is a solution to both equations if and only if it lies on both lines (their intersection).'
    }
  },

  q12: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Substitution Setup Step',
      prompt: 'When solving <span class="math">2x - 3y = 14</span> and <span class="math">y = x + 2</span> by substitution, what equation do you get after substituting for <span class="math">y</span>?',
      options: [
        { id: 'A', html: '<span class="math">2x - 3x + 2 = 14</span>' },
        { id: 'B', html: '<span class="math">2x - 3(x + 2) = 14</span>' },
        { id: 'C', html: '<span class="math">2(x + 2) - 3y = 14</span>' },
        { id: 'D', html: '<span class="math">2x + 3(x + 2) = 14</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Always wrap (x + 2) in parentheses so -3 distributes to +2 as well!',
        B: 'Correct! Replace y with (x + 2) inside parentheses: 2x - 3(x + 2) = 14.',
        C: 'You replaced x instead of y!',
        D: 'Keep the minus sign in front of 3: 2x - 3(x + 2) = 14.'
      },
      explain: 'Substitute the entire expression (x + 2) in place of y using parentheses: 2x - 3(x + 2) = 14.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Back-Substituting a Found Variable',
      prompt: 'If you know <span class="math">x = 5</span> and <span class="math">y = 2x - 3</span>, find <span class="math">y</span>.',
      options: [
        { id: 'A', html: '<span class="math">4</span>' },
        { id: 'B', html: '<span class="math">7</span>' },
        { id: 'C', html: '<span class="math">13</span>' },
        { id: 'D', html: '<span class="math">22</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '(5 - 3) × 2 = 4, but order of operations multiplies 2 × 5 first!',
        B: 'Correct! y = 2(5) - 3 = 10 - 3 = 7.',
        C: 'Subtract 3 instead of adding 3: 10 - 3 = 7.',
        D: 'Make sure 2x means 2 × 5 = 10, not placing digits together as 25.'
      },
      explain: 'Plug x = 5 into y = 2x - 3: y = 2(5) - 3 = 10 - 3 = 7.'
    }
  },

  q13: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Choosing a Multiplier for Elimination',
      prompt: 'In the system <span class="math">2x + 6y = 10</span> and <span class="math">3x - 2y = 8</span>, which step immediately eliminates <span class="math">y</span> when added?',
      options: [
        { id: 'A', html: 'Multiply the second equation by <span class="math">3</span> so <span class="math">+6y</span> and <span class="math">-6y</span> cancel' },
        { id: 'B', html: 'Multiply the second equation by <span class="math">2</span>' },
        { id: 'C', html: 'Add the two equations as they are without multiplying' },
        { id: 'D', html: 'Multiply the first equation by <span class="math">3</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 3(-2y) = -6y, which cancels +6y in the first equation when added.',
        B: '2(-2y) = -4y, which does not cancel +6y.',
        C: 'Adding directly gives +6y + (-2y) = +4y, so y is not eliminated.',
        D: 'Multiplying the top by 3 gives +18y, which won’t match -2y.'
      },
      explain: 'Multiply 3x - 2y = 8 by 3 to get 9x - 6y = 24; then +6y and -6y cancel upon addition.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Adding Equations to Eliminate Opposites',
      prompt: 'Add the two equations together: <span class="math">(4x + 5y = 14)</span> and <span class="math">(2x - 5y = 4)</span>.',
      options: [
        { id: 'A', html: '<span class="math">6x = 18</span>' },
        { id: 'B', html: '<span class="math">6x + 10y = 18</span>' },
        { id: 'C', html: '<span class="math">2x = 10</span>' },
        { id: 'D', html: '<span class="math">6x = 10</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! 4x + 2x = 6x, +5y + (-5y) = 0, and 14 + 4 = 18 -> 6x = 18.',
        B: '+5y and -5y are opposites, so they cancel to 0 rather than 10y.',
        C: 'You subtracted the equations instead of adding them.',
        D: 'Add the right sides too: 14 + 4 = 18.'
      },
      explain: 'Add column by column: (4x + 2x) + (5y - 5y) = 14 + 4 -> 6x = 18 (x = 3).'
    }
  },

  q14: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Rewriting Linear Inequalities into Boundary Form',
      prompt: 'Rewrite <span class="math">x + y &le; 2</span> in slope-intercept inequality form (<span class="math">y</span> isolated on the left).',
      options: [
        { id: 'A', html: '<span class="math">y &le; x + 2</span>' },
        { id: 'B', html: '<span class="math">y &le; -x + 2</span>' },
        { id: 'C', html: '<span class="math">y &ge; -x + 2</span>' },
        { id: 'D', html: '<span class="math">y &le; x - 2</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Subtracting x from both sides makes it -x on the right.',
        B: 'Correct! Subtract x from both sides -> y ≤ -x + 2 (keep ≤ since we did not multiply/divide by a negative).',
        C: 'Only flip the inequality symbol when multiplying or dividing by a negative, not when subtracting.',
        D: '2 stays positive and x becomes negative.'
      },
      explain: 'Subtract x from both sides: y ≤ -x + 2 (solid line, slope -1, y-intercept 2, shaded below).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Graphing Horizontal Inequalities (y > k)',
      prompt: 'How do you graph the single inequality <span class="math">y &gt; -1</span>?',
      options: [
        { id: 'A', html: 'Solid horizontal line at <span class="math">y = -1</span>, shaded above' },
        { id: 'B', html: 'Dashed horizontal line at <span class="math">y = -1</span>, shaded above' },
        { id: 'C', html: 'Dashed vertical line at <span class="math">x = -1</span>, shaded right' },
        { id: 'D', html: 'Dashed horizontal line at <span class="math">y = -1</span>, shaded below' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '> has no equals bar, so the line must be dashed.',
        B: 'Correct! y = -1 is horizontal; > uses a dashed line and shades above (greater y-values).',
        C: 'Vertical lines have equations x = c, whereas y = -1 is horizontal.',
        D: 'y > -1 means y-values larger than -1, which lie above the line.'
      },
      explain: 'y = -1 is a horizontal line; strict > makes it dashed and shaded upward.'
    }
  },

  q15: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Solving 2×2 Sum-and-Difference Systems',
      prompt: 'Solve the 2×2 system: <span class="math">x + y = 7</span> and <span class="math">x - y = 3</span>.',
      options: [
        { id: 'A', html: '<span class="math">(5, 2)</span>' },
        { id: 'B', html: '<span class="math">(2, 5)</span>' },
        { id: 'C', html: '<span class="math">(4, 3)</span>' },
        { id: 'D', html: '<span class="math">(6, 1)</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Add the equations: 2x = 10 -> x = 5, then 5 + y = 7 -> y = 2.',
        B: 'Check x - y: 2 - 5 = -3, not +3.',
        C: 'Check x - y: 4 - 3 = 1, not 3.',
        D: 'Check x - y: 6 - 1 = 5, not 3.'
      },
      explain: 'Adding (x + y = 7) + (x - y = 3) eliminates y: 2x = 10 -> x = 5 -> y = 2.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Checking a Solution Triple by Substitution',
      prompt: 'Does the ordered triple <span class="math">(2, 1, 3)</span> satisfy <span class="math">x + y + z = 6</span>?',
      options: [
        { id: 'A', html: 'Yes, because <span class="math">2 + 1 + 3 = 6</span>' },
        { id: 'B', html: 'No, because <span class="math">2 + 1 + 3 = 5</span>' },
        { id: 'C', html: 'No, because <span class="math">2 &middot; 1 &middot; 3 = 6</span>' },
        { id: 'D', html: 'Only if <span class="math">z = 0</span>' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Substituting x = 2, y = 1, z = 3 gives 2 + 1 + 3 = 6, which matches.',
        B: 'Re-add carefully: 2 + 1 = 3, plus 3 = 6.',
        C: 'The equation adds x + y + z, and 2 + 1 + 3 equals 6 cleanly.',
        D: 'With z = 3, the sum already equals 6.'
      },
      explain: 'Substitute x = 2, y = 1, z = 3 directly: 2 + 1 + 3 = 6.'
    }
  }
};
