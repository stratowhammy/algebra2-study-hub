// Algebra 1 Scaffolded Questions (Level 2 Medium Bridge & Level 1 Easy Foundation)
// Paired 1-to-1 with Module 3 Diagnostic Questions q1..q15

export const MOD3_SCAFFOLDS = {
  q1: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Direction of Opening (Max vs. Min)',
      prompt: 'Which quadratic function opens <strong>downward</strong> (giving it a <strong>maximum</strong> point)?',
      options: [
        { id: 'A', html: '<span class="math">y = 2x<sup>2</sup> - 5x + 1</span>' },
        { id: 'B', html: '<span class="math">y = -3x<sup>2</sup> + 4x - 2</span>' },
        { id: 'C', html: '<span class="math">y = (x - 4)<sup>2</sup> - 7</span>' },
        { id: 'D', html: '<span class="math">y = 0.5x<sup>2</sup> + 3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Leading coefficient a = +2 > 0 opens upward (minimum), not downward.',
        B: 'Correct! Leading coefficient a = -3 < 0 makes the parabola open downward with a peak (maximum).',
        C: 'Leading coefficient outside (x - 4)² is +1 > 0, so it opens upward.',
        D: 'Leading coefficient a = +0.5 > 0 is positive, so it opens upward.'
      },
      explain: 'Look at the coefficient a in front of x² (or (x - h)²): a < 0 opens downward and creates a maximum.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Meaning of Leading Coefficient Sign (a < 0)',
      prompt: 'In <span class="math">y = ax<sup>2</sup> + bx + c</span>, what happens to the parabola when <span class="math">a &lt; 0</span>?',
      options: [
        { id: 'A', html: 'It opens upward and has a minimum' },
        { id: 'B', html: 'It opens downward and has a maximum' },
        { id: 'C', html: 'It becomes a straight horizontal line' },
        { id: 'D', html: 'It always passes through <span class="math">(0, 0)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Opening upward with a minimum occurs when a > 0 (positive).',
        B: 'Correct! A negative a value flips the U-shape upside down, making the vertex a maximum.',
        C: 'It only loses its curve if a = 0, not when a < 0.',
        D: 'The y-intercept is (0, c), which depends on c, not the sign of a.'
      },
      explain: 'Think of negative a as a frown: opens downward with a highest point (maximum) at the vertex.'
    }
  },

  q2: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Computing Average Rate of Change',
      prompt: 'Find the <strong>average rate of change</strong> of <span class="math">f(x) = x<sup>2</sup></span> over the interval <span class="math">[1, 4]</span>.',
      options: [
        { id: 'A', html: '<span class="math">3</span>' },
        { id: 'B', html: '<span class="math">5</span>' },
        { id: 'C', html: '<span class="math">15</span>' },
        { id: 'D', html: '<span class="math">4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '3 is the denominator (4 - 1); divide f(4) - f(1) = 15 by 3.',
        B: 'Correct! f(1) = 1 and f(4) = 16, so (16 - 1) / (4 - 1) = 15 / 3 = 5.',
        C: '15 is only the total change in y (16 - 1); still divide by (4 - 1 = 3).',
        D: 'Compute (f(4) - f(1)) / (4 - 1) = (16 - 1)/3 = 5.'
      },
      explain: 'Average rate of change = (f(4) - f(1)) / (4 - 1) = (16 - 1) / 3 = 5.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Average Rate of Change Formula',
      prompt: 'Which expression gives the <strong>average rate of change</strong> of <span class="math">f(x)</span> from <span class="math">x = a</span> to <span class="math">x = b</span>?',
      options: [
        { id: 'A', html: '<span class="math"><span class="frac"><span>b - a</span><span>f(b) - f(a)</span></span></span>' },
        { id: 'B', html: '<span class="math"><span class="frac"><span>f(b) - f(a)</span><span>b - a</span></span></span>' },
        { id: 'C', html: '<span class="math">f(b) + f(a)</span>' },
        { id: 'D', html: '<span class="math"><span class="frac"><span>f(b)</span><span>b</span></span></span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'That puts Δx on top instead of Δy (upside down).',
        B: 'Correct! Average rate of change is the secant slope: change in output divided by change in input.',
        C: 'You must find a slope (ratio of differences), not just add outputs.',
        D: 'Both endpoints a and b are needed to compute change over [a, b].'
      },
      explain: 'Average rate of change over [a, b] is simply the slope between (a, f(a)) and (b, f(b)): (f(b) - f(a)) / (b - a).'
    }
  },

  q3: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Finding Axis of Symmetry from x-Intercepts',
      prompt: 'A parabola crosses the x-axis at <span class="math">x = -3</span> and <span class="math">x = 7</span>. What is its <strong>axis of symmetry</strong>?',
      options: [
        { id: 'A', html: '<span class="math">x = 5</span>' },
        { id: 'B', html: '<span class="math">x = 2</span>' },
        { id: 'C', html: '<span class="math">x = -2</span>' },
        { id: 'D', html: '<span class="math">x = 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '7 - (-3) = 10 -> 10/2 = 5 is the half-distance, whereas midpoint ADDS (-3 + 7)/2 = 2.',
        B: 'Correct! The axis of symmetry sits halfway between the intercepts: x = (-3 + 7)/2 = 2.',
        C: '-3 + 7 = +4 (not -4), so dividing by 2 gives +2.',
        D: 'Remember to divide the sum (-3 + 7 = 4) by 2 to get the midpoint.'
      },
      explain: 'Because parabolas are symmetric, the axis of symmetry is the midpoint of its two x-intercepts: x = (-3 + 7)/2 = 2.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Midpoint (Average) of Two Numbers',
      prompt: 'What number lies <strong>exactly halfway</strong> between <span class="math">-4</span> and <span class="math">6</span> on a number line?',
      options: [
        { id: 'A', html: '<span class="math">-1</span>' },
        { id: 'B', html: '<span class="math">1</span>' },
        { id: 'C', html: '<span class="math">2</span>' },
        { id: 'D', html: '<span class="math">5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '-4 + 6 = +2, and +2 ÷ 2 = +1 (not -1).',
        B: 'Correct! (-4 + 6) / 2 = 2 / 2 = 1 (which is 5 units away from both -4 and 6).',
        C: '2 is the sum (-4 + 6); divide by 2 to find the halfway average.',
        D: '5 is half the distance between them, not the midpoint coordinate itself.'
      },
      explain: 'Average the two numbers: (-4 + 6) / 2 = 2 / 2 = 1.'
    }
  },

  q4: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Converting Vertex Form to Standard Form',
      prompt: 'Rewrite <span class="math">y = 2(x - 1)<sup>2</sup> + 3</span> in standard form <span class="math">y = ax<sup>2</sup> + bx + c</span>.',
      options: [
        { id: 'A', html: '<span class="math">y = 2x<sup>2</sup> + 5</span>' },
        { id: 'B', html: '<span class="math">y = 2x<sup>2</sup> - 4x + 5</span>' },
        { id: 'C', html: '<span class="math">y = 2x<sup>2</sup> - 2x + 4</span>' },
        { id: 'D', html: '<span class="math">y = 2x<sup>2</sup> - 4x + 4</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Careful: (x - 1)² = x² - 2x + 1, not x² + 1! Do not forget the middle -2x term.',
        B: 'Correct! 2(x² - 2x + 1) + 3 = 2x² - 4x + 2 + 3 = 2x² - 4x + 5.',
        C: 'Make sure 2 multiplies ALL three terms inside (x² - 2x + 1): 2(-2x) = -4x and 2(1) + 3 = 5.',
        D: '2(1) + 3 = 2 + 3 = 5, not 4.'
      },
      explain: 'Expand (x - 1)² first to get x² - 2x + 1, multiply by 2 (2x² - 4x + 2), then add 3: 2x² - 4x + 5.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Squaring a Binomial (FOIL)',
      prompt: 'Expand <span class="math">(x - 4)<sup>2</sup></span> completely.',
      options: [
        { id: 'A', html: '<span class="math">x<sup>2</sup> - 16</span>' },
        { id: 'B', html: '<span class="math">x<sup>2</sup> + 16</span>' },
        { id: 'C', html: '<span class="math">x<sup>2</sup> - 8x + 16</span>' },
        { id: 'D', html: '<span class="math">x<sup>2</sup> - 4x + 16</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '(x - 4)² means (x - 4)(x - 4), which includes -4x - 4x in the middle and (-4)(-4) = +16.',
        B: 'Do not forget the middle term -8x from multiplying Outer and Inner terms!',
        C: 'Correct! (x - 4)(x - 4) = x² - 4x - 4x + 16 = x² - 8x + 16.',
        D: 'There are TWO -4x terms (Outer and Inner), making -8x.'
      },
      explain: 'Write (x - 4)² as (x - 4)(x - 4) and use FOIL: x² - 4x - 4x + 16 = x² - 8x + 16.'
    }
  },

  q5: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Vertex x-Coordinate Formula (-b / 2a)',
      prompt: 'Find the x-coordinate of the vertex for <span class="math">y = 2x<sup>2</sup> - 12x + 7</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = -3</span>' },
        { id: 'B', html: '<span class="math">x = 3</span>' },
        { id: 'C', html: '<span class="math">x = 6</span>' },
        { id: 'D', html: '<span class="math">x = -6</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Since b = -12, -b = -(-12) = +12, giving +12 / 4 = +3.',
        B: 'Correct! h = -b / (2a) = -(-12) / (2·2) = 12 / 4 = 3.',
        C: 'Divide by 2a = 4, not by a = 2.',
        D: 'Both sign (-(-12) = +12) and denominator (2a = 4) matter -> +3.'
      },
      explain: 'Use x = -b / (2a) with a = 2, b = -12: x = 12 / (2 · 2) = 12 / 4 = 3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Identifying Quadratic Parameters a, b, c',
      prompt: 'In the quadratic equation <span class="math">y = 3x<sup>2</sup> - 18x + 20</span>, what are <span class="math">a</span>, <span class="math">b</span>, and <span class="math">c</span>?',
      options: [
        { id: 'A', html: '<span class="math">a = 3, b = 18, c = 20</span>' },
        { id: 'B', html: '<span class="math">a = 3, b = -18, c = 20</span>' },
        { id: 'C', html: '<span class="math">a = 3x<sup>2</sup>, b = -18x, c = 20</span>' },
        { id: 'D', html: '<span class="math">a = 20, b = -18, c = 3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Keep the minus sign attached to b: b = -18.',
        B: 'Correct! a = 3 (x² coeff), b = -18 (x coeff), c = 20 (constant).',
        C: 'Parameters a, b, and c are strictly the numerical coefficients, without variables.',
        D: 'Order matters: a belongs to x², not the constant term.'
      },
      explain: 'Match ax² + bx + c directly to 3x² + (-18)x + 20: a = 3, b = -18, c = 20.'
    }
  },

  q6: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Zero Product Property with Binomials',
      prompt: 'Solve using the Zero Product Property: <span class="math">(2x + 3)(x - 5) = 0</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = <span class="frac"><span>3</span><span>2</span></span>, x = -5</span>' },
        { id: 'B', html: '<span class="math">x = -<span class="frac"><span>3</span><span>2</span></span>, x = 5</span>' },
        { id: 'C', html: '<span class="math">x = -3, x = 5</span>' },
        { id: 'D', html: '<span class="math">x = -<span class="frac"><span>2</span><span>3</span></span>, x = 5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Both signs are backwards: solve 2x + 3 = 0 -> x = -3/2, and x - 5 = 0 -> x = +5.',
        B: 'Correct! Setting 2x + 3 = 0 gives x = -3/2, and setting x - 5 = 0 gives x = 5.',
        C: 'Don’t forget to divide by 2 when solving 2x + 3 = 0.',
        D: '2x = -3 divides by 2 to give -3/2, not -2/3.'
      },
      explain: 'Set each factor equal to 0: 2x + 3 = 0 -> x = -3/2, and x - 5 = 0 -> x = 5.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Factoring Simple Trinomials (a = 1)',
      prompt: 'Factor the quadratic expression: <span class="math">x<sup>2</sup> - 5x + 6</span>.',
      options: [
        { id: 'A', html: '<span class="math">(x - 6)(x + 1)</span>' },
        { id: 'B', html: '<span class="math">(x - 2)(x - 3)</span>' },
        { id: 'C', html: '<span class="math">(x + 2)(x + 3)</span>' },
        { id: 'D', html: '<span class="math">(x + 2)(x - 3)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '(-6)(+1) = -6, not +6!',
        B: 'Correct! (-2) × (-3) = +6 and (-2) + (-3) = -5.',
        C: '(+2) + (+3) = +5, but the middle term is -5x.',
        D: '(+2)(-3) = -6, whereas the constant term is +6.'
      },
      explain: 'Find two numbers multiplying to +6 and adding to -5: -2 and -3 -> (x - 2)(x - 3).'
    }
  },

  q7: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Factoring Out the Full GCF First',
      prompt: 'Factor out the <strong>Greatest Common Factor (GCF)</strong> from <span class="math">6x<sup>3</sup> + 9x<sup>2</sup> - 15x</span>.',
      options: [
        { id: 'A', html: '<span class="math">3(2x<sup>3</sup> + 3x<sup>2</sup> - 5x)</span>' },
        { id: 'B', html: '<span class="math">3x(2x<sup>2</sup> + 3x - 5)</span>' },
        { id: 'C', html: '<span class="math">x(6x<sup>2</sup> + 9x - 15)</span>' },
        { id: 'D', html: '<span class="math">6x(x<sup>2</sup> + 3x - 5)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Every term also contains x, so pull out x along with 3 (GCF = 3x).',
        B: 'Correct! The GCF of 6x³, 9x², and 15x is 3x, leaving 2x² + 3x - 5 inside.',
        C: 'The numbers 6, 9, and 15 still share a common factor of 3.',
        D: '6 does not divide 9 or 15 evenly.'
      },
      explain: 'Pull out both the number GCF (3) and lowest variable power (x): 3x(2x² + 3x - 5).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Finding Monomial GCF',
      prompt: 'What is the Greatest Common Factor (GCF) of <span class="math">12x<sup>2</sup></span> and <span class="math">18x</span>?',
      options: [
        { id: 'A', html: '<span class="math">3x</span>' },
        { id: 'B', html: '<span class="math">6</span>' },
        { id: 'C', html: '<span class="math">6x</span>' },
        { id: 'D', html: '<span class="math">12x</span>' }
      ],
      ans: ['C'],
      optionFeedback: {
        A: '3 divides both 12 and 18, but 6 is larger (greatest!).',
        B: 'Both terms also share an x factor.',
        C: 'Correct! GCF(12, 18) = 6 and lowest x power is x¹, giving 6x.',
        D: '12 does not divide 18 evenly.'
      },
      explain: 'Greatest number dividing 12 and 18 is 6; lowest x power shared is x -> GCF = 6x.'
    }
  },

  q8: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Simplifying Radicals',
      prompt: 'Write <span class="math">&radic;48</span> in <strong>simplest radical form</strong>.',
      options: [
        { id: 'A', html: '<span class="math">2&radic;12</span>' },
        { id: 'B', html: '<span class="math">4&radic;3</span>' },
        { id: 'C', html: '<span class="math">3&radic;4</span>' },
        { id: 'D', html: '<span class="math">16&radic;3</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '√12 can still be simplified further (12 = 4 × 3); look for the LARGEST perfect square factor of 48.',
        B: 'Correct! 48 = 16 × 3, and √16 = 4, leaving 4√3.',
        C: '16 is the perfect square (whose root is 4), not 3.',
        D: 'Remember to take the square root of 16 (√16 = 4) when bringing it outside!'
      },
      explain: 'Split 48 using its largest perfect square factor 16: √48 = √(16 · 3) = 4√3.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Solving x² = k by Square Roots',
      prompt: 'Solve for all real solutions: <span class="math">x<sup>2</sup> = 36</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = 6</span> only' },
        { id: 'B', html: '<span class="math">x = &plusmn;6</span>' },
        { id: 'C', html: '<span class="math">x = &plusmn;18</span>' },
        { id: 'D', html: '<span class="math">x = 6</span> or <span class="math">x = 18</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Remember (-6)² = 36 too! Taking √ of both sides always introduces ±.',
        B: 'Correct! Both +6 and -6 square to 36 -> x = ±6.',
        C: 'Square root of 36 is 6 (since 6 × 6 = 36), not 36 ÷ 2.',
        D: 'Do not divide 36 by 2; find the number that multiplies by itself to make 36.'
      },
      explain: 'Take square roots on both sides and include ±: x = ±√36 = ±6.'
    }
  },

  q9: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Finding c to Complete the Square',
      prompt: 'What constant <span class="math">c</span> completes the square to turn <span class="math">x<sup>2</sup> - 10x + c</span> into a perfect square trinomial?',
      options: [
        { id: 'A', html: '<span class="math">10</span>' },
        { id: 'B', html: '<span class="math">25</span>' },
        { id: 'C', html: '<span class="math">-25</span>' },
        { id: 'D', html: '<span class="math">100</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You must square half of b: (-10 / 2)² = (-5)² = 25.',
        B: 'Correct! Half of -10 is -5, and (-5)² = +25, forming (x - 5)².',
        C: 'Squaring a negative always gives a POSITIVE constant: (-5)² = +25.',
        D: 'Take HALF of -10 BEFORE squaring: (-10/2)² = 25, not (-10)².'
      },
      explain: 'Take (b / 2)² = (-10 / 2)² = (-5)² = 25.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Solving Perfect Square Equations (x - h)² = k',
      prompt: 'Solve for <span class="math">x</span>: <span class="math">(x - 3)<sup>2</sup> = 25</span>.',
      options: [
        { id: 'A', html: '<span class="math">x = 8</span> only' },
        { id: 'B', html: '<span class="math">x = 8</span> or <span class="math">x = -2</span>' },
        { id: 'C', html: '<span class="math">x = -8</span> or <span class="math">x = 2</span>' },
        { id: 'D', html: '<span class="math">x = 28</span> or <span class="math">x = -22</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Taking √25 gives BOTH +5 and -5, yielding two answers!',
        B: 'Correct! x - 3 = ±5 -> x = 3 + 5 = 8 and x = 3 - 5 = -2.',
        C: 'When solving x - 3 = ±5, add +3 to ±5: 3 + 5 = 8 and 3 - 5 = -2.',
        D: 'Take the square root of 25 (√25 = 5) before adding 3!'
      },
      explain: 'Take square roots: x - 3 = ±5. Adding 3 gives x = 3 + 5 = 8 and x = 3 - 5 = -2.'
    }
  },

  q10: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Evaluating the Discriminant b² - 4ac',
      prompt: 'Compute the discriminant <span class="math">b<sup>2</sup> - 4ac</span> of <span class="math">x<sup>2</sup> - 4x + 5 = 0</span> and determine the number of real solutions.',
      options: [
        { id: 'A', html: '<span class="math">36</span>; 2 real solutions' },
        { id: 'B', html: '<span class="math">-4</span>; 0 real solutions' },
        { id: 'C', html: '<span class="math">-36</span>; 0 real solutions' },
        { id: 'D', html: '<span class="math">0</span>; 1 real solution' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Subtract 4ac from b² rather than adding: 16 - 20 = -4.',
        B: 'Correct! (-4)² - 4(1)(5) = 16 - 20 = -4 < 0 -> 0 real solutions.',
        C: '(-4)² is +16, not -16!',
        D: '16 - 20 = -4, not 0.'
      },
      explain: 'With a = 1, b = -4, c = 5: b² - 4ac = (-4)² - 4(1)(5) = 16 - 20 = -4 (negative -> 0 real solutions).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Discriminant Formula',
      prompt: 'Which expression is the <strong>discriminant</strong> inside the Quadratic Formula?',
      options: [
        { id: 'A', html: '<span class="math">-<span class="frac"><span>b</span><span>2a</span></span></span>' },
        { id: 'B', html: '<span class="math">b<sup>2</sup> - 4ac</span>' },
        { id: 'C', html: '<span class="math">b<sup>2</sup> + 4ac</span>' },
        { id: 'D', html: '<span class="math">4ac - b<sup>2</sup></span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '-b / (2a) finds the vertex x-coordinate, not the discriminant.',
        B: 'Correct! b² - 4ac is the expression under the square root sign that classifies real vs. complex roots.',
        C: 'It uses subtraction (-4ac), not addition.',
        D: 'Order is b² first minus 4ac, not the reverse.'
      },
      explain: 'In x = [-b ± √(b² - 4ac)] / (2a), the discriminant is b² - 4ac.'
    }
  },

  q11: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Finding the Center x-Value of a Parabola Table',
      prompt: 'To build a symmetric 5-point table for <span class="math">f(x) = 2x<sup>2</sup> + 8x - 3</span>, which <span class="math">x</span>-value goes in the <strong>middle row</strong> (the vertex)?',
      options: [
        { id: 'A', html: '<span class="math">x = 2</span>' },
        { id: 'B', html: '<span class="math">x = -2</span>' },
        { id: 'C', html: '<span class="math">x = -4</span>' },
        { id: 'D', html: '<span class="math">x = 0</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Watch the minus sign in h = -b / (2a): -(8)/(2·2) = -2.',
        B: 'Correct! h = -8 / (2·2) = -8 / 4 = -2.',
        C: 'Divide -b by 2a = 4, not a = 2.',
        D: 'A parabola table centers at the vertex x = -b/(2a), not always at x = 0.'
      },
      explain: 'Find the vertex x-coordinate first: x = -b/(2a) = -8/(2·2) = -2.'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Building Consecutive Symmetric Integers',
      prompt: 'If a parabola’s vertex is at <span class="math">x = 3</span>, which 5 consecutive integer <span class="math">x</span>-values are centered around it?',
      options: [
        { id: 'A', html: '<span class="math">-2, -1, 0, 1, 2</span>' },
        { id: 'B', html: '<span class="math">1, 2, 3, 4, 5</span>' },
        { id: 'C', html: '<span class="math">3, 4, 5, 6, 7</span>' },
        { id: 'D', html: '<span class="math">-5, -4, 3, 4, 5</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'That list centers on x = 0 instead of x = 3.',
        B: 'Correct! Step 1 and 2 units left (2, 1) and right (4, 5) of vertex x = 3.',
        C: 'Putting 3 first loses the symmetric left side of the parabola.',
        D: '1 and 2 mirror 4 and 5 cleanly at equal distances from 3.'
      },
      explain: 'Center on 3 and list two integers below and two integers above: 1, 2, 3, 4, 5.'
    }
  },

  q12: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Reading the Vertex from Vertex Form',
      prompt: 'What is the vertex of <span class="math">f(x) = (x - 4)<sup>2</sup> + 1</span>?',
      options: [
        { id: 'A', html: '<span class="math">(-4, 1)</span>' },
        { id: 'B', html: '<span class="math">(4, 1)</span>' },
        { id: 'C', html: '<span class="math">(4, -1)</span>' },
        { id: 'D', html: '<span class="math">(-4, -1)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'h flips sign inside (x - h)²: x - 4 = 0 happens at x = +4, not -4.',
        B: 'Correct! In f(x) = a(x - h)² + k, vertex is (h, k) = (4, 1).',
        C: 'k keeps its exact sign (+1), only h flips sign.',
        D: 'Only h changes sign relative to the parenthesis; k stays +1.'
      },
      explain: 'Match f(x) = (x - 4)² + 1 to a(x - h)² + k: h = 4, k = 1 -> vertex (4, 1).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Upward vs. Downward Parabola Opening',
      prompt: 'Does the graph of <span class="math">f(x) = (x - 2)<sup>2</sup> - 3</span> open <strong>upward</strong> or <strong>downward</strong>?',
      options: [
        { id: 'A', html: 'Upward (U-shape), because <span class="math">a = +1 &gt; 0</span>' },
        { id: 'B', html: 'Downward (∩-shape), because <span class="math">k = -3 &lt; 0</span>' },
        { id: 'C', html: 'Downward (∩-shape), because of <span class="math">x - 2</span>' },
        { id: 'D', html: 'Opens sideways to the right' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! The coefficient a in front of (x - 2)² is +1 > 0, so it opens upward.',
        B: 'k = -3 only shifts the vertex down to y = -3; it does not flip the opening direction.',
        C: 'x - 2 only shifts the vertex horizontally right by 2.',
        D: 'y = a(x - h)² + k functions always open vertically (up or down).'
      },
      explain: 'Opening direction depends strictly on a in front of (x - h)²: a = +1 > 0 means upward.'
    }
  },

  q13: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Testing (0, 0) in a Quadratic Inequality',
      prompt: 'Test <span class="math">(0, 0)</span> in the inequality <span class="math">y &gt; x<sup>2</sup> - 4x - 5</span>. Should you shade the region containing <span class="math">(0, 0)</span>?',
      options: [
        { id: 'A', html: 'Yes, because <span class="math">0 &gt; -5</span> is True' },
        { id: 'B', html: 'No, because <span class="math">0 &gt; -5</span> is False' },
        { id: 'C', html: 'No, because <span class="math">0 &gt; 5</span> is False' },
        { id: 'D', html: 'Yes, because <span class="math">0 &gt; 5</span> is True' }
      ],
      ans: ['A'],
      optionFeedback: {
        A: 'Correct! Plugging in (0, 0) gives 0 > -5 (True), so shade inside the parabola containing (0, 0).',
        B: '0 is greater than -5 on the number line, so 0 > -5 is TRUE.',
        C: '0² - 4(0) - 5 = -5, not +5.',
        D: 'Careful with the sign of -5: it gives 0 > -5 (True).'
      },
      explain: 'Substitute x = 0, y = 0: 0 > 0 - 0 - 5 -> 0 > -5, which is true, so shade the region containing (0, 0).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Dashed vs. Solid Boundary Curve',
      prompt: 'When graphing <span class="math">y &gt; x<sup>2</sup> - 2x - 3</span>, is the parabola boundary curve <strong>dashed</strong> or <strong>solid</strong>?',
      options: [
        { id: 'A', html: 'Solid curve' },
        { id: 'B', html: 'Dashed curve' },
        { id: 'C', html: 'Half solid and half dashed' },
        { id: 'D', html: 'A straight dashed line' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Solid curves only appear with ≤ or ≥ (when points on the curve itself count as solutions).',
        B: 'Correct! Strict > (or <) excludes the boundary itself, so draw a dashed parabola.',
        C: 'The entire parabola boundary uses one consistent style (dashed for >).',
        D: 'Because of x², the boundary is a curved parabola, not a straight line.'
      },
      explain: 'Strict inequalities (< or >) always use a dashed boundary; ≤ and ≥ use a solid boundary.'
    }
  },

  q14: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Finding a Mirror Point Across Axis of Symmetry',
      prompt: 'A parabola has axis of symmetry <span class="math">x = 2</span> and passes through <span class="math">(5, 7)</span>. What symmetric mirror point MUST also lie on the parabola?',
      options: [
        { id: 'A', html: '<span class="math">(-5, 7)</span>' },
        { id: 'B', html: '<span class="math">(-1, 7)</span>' },
        { id: 'C', html: '<span class="math">(1, 7)</span>' },
        { id: 'D', html: '<span class="math">(5, -7)</span>' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'You reflected across the y-axis (x = 0) instead of across x = 2!',
        B: 'Correct! (5, 7) is 3 units right of x = 2; step 3 units left of x = 2 -> 2 - 3 = -1 -> (-1, 7).',
        C: 'From x = 2, stepping 3 units left reaches -1, not +1.',
        D: 'Horizontal symmetry keeps the same height y = 7 and mirrors x across the axis.'
      },
      explain: 'Distance from axis x = 2 to x = 5 is 3 units right. Mirror 3 units left: x = 2 - 3 = -1, keeping y = 7 -> (-1, 7).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Horizontal Distance on a Number Line',
      prompt: 'How many units apart are <span class="math">x = -1</span> and <span class="math">x = -3</span>?',
      options: [
        { id: 'A', html: '<span class="math">1</span> unit' },
        { id: 'B', html: '<span class="math">2</span> units' },
        { id: 'C', html: '<span class="math">4</span> units' },
        { id: 'D', html: '<span class="math">-2</span> units' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Counting steps from -3 to -1: -3 -> -2 -> -1 is 2 steps.',
        B: 'Correct! |-1 - (-3)| = |-1 + 3| = 2 units.',
        C: 'Both numbers are negative (same side of 0), so subtract rather than adding 1 + 3.',
        D: 'Distance is always non-negative (+2 units).'
      },
      explain: 'Find distance using |-1 - (-3)| = 2 units.'
    }
  },

  q15: {
    medium: {
      level: 2,
      label: 'Bridge',
      skill: 'Determining Shading from (0, 0) Test',
      prompt: 'After substituting <span class="math">(0, 0)</span> into <span class="math">y &le; x<sup>2</sup> - 3x - 2</span>, you get <span class="math">0 &le; -2</span>. Where do you shade?',
      options: [
        { id: 'A', html: 'Shade the side containing <span class="math">(0, 0)</span>' },
        { id: 'B', html: 'Shade the side NOT containing <span class="math">(0, 0)</span>' },
        { id: 'C', html: 'Shade only on the x-axis' },
        { id: 'D', html: 'Do not shade at all' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: '0 ≤ -2 is FALSE (0 is larger than -2), so (0, 0) is NOT a solution!',
        B: 'Correct! Because 0 ≤ -2 is FALSE, shade the opposite region away from (0, 0).',
        C: 'An inequality shades a full 2D region on one side of the parabola.',
        D: 'Unless there is no region, one entire side of the boundary satisfies the inequality.'
      },
      explain: '0 ≤ -2 is False, meaning (0, 0) fails the inequality—so always shade the region NOT containing (0, 0).'
    },
    easy: {
      level: 1,
      label: 'Foundation',
      skill: 'Solid vs. Dashed Inequality Symbol Recognition',
      prompt: 'Does the inequality symbol <span class="math">&le;</span> use a <strong>solid</strong> or <strong>dashed</strong> boundary?',
      options: [
        { id: 'A', html: 'Dashed boundary' },
        { id: 'B', html: 'Solid boundary' },
        { id: 'C', html: 'Dotted points only' },
        { id: 'D', html: 'No boundary line/curve needed' }
      ],
      ans: ['B'],
      optionFeedback: {
        A: 'Dashed is used only when there is no equals bar (< or >).',
        B: 'Correct! The equals bar in ≤ ("less than or equal to") means boundary points ARE solutions, so draw it solid.',
        C: 'Continuous polynomial/quadratic inequalities use a smooth solid curve.',
        D: 'Every inequality needs its boundary drawn to separate solutions from non-solutions.'
      },
      explain: 'Remember: solid line/curve for ≤ and ≥ (equals bar included); dashed for < and >.'
    }
  }
};
