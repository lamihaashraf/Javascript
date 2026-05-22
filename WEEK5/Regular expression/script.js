// 1-literal characters

// let pattern=/cat/i
// let result=pattern.test('that my Cat')
// console.log(result)


// 2-metacharacters

// let pattern=/h.t/
// console.log(pattern.test('hot'))
// console.log(pattern.test('heat'))


// 3-character classses

// 1)custom set[]

// let pattern=/[cr]at/
// let result=pattern.test('rat or cat')
// console.log(result)


// 2)predefined classses

// let pattern=/\d/
// console.log(pattern.test(123))


// 4-quantifier

// let pattern=/ab+/
// console.log(pattern.test('ab'))
// console.log(pattern.test('aaabbb'))
// console.log(pattern.test('bbbaaa'))
// console.log(pattern.test('ababab'))



// 5-Anchors

// let pattern=/^Hello/
// let res=pattern.test('Hello guys')
// let result=pattern.test('Hi guys')
// console.log(res)
// console.log(result)




// end-$

// let pattern=/world$/
// let res=pattern.test('Hello world')
// let result=pattern.test('Hi guys')
// console.log(res)
// console.log(result)



// 6-Groups

// let pattern=/(ab)+/
// console.log(pattern.test('abaa'))
// console.log(pattern.test('bbaa'))



// 7-Alternation(OR |)

// let pattern=/dog|cat/
// console.log(pattern.test('i have a dog'))


// 8-Escape characters

// let pattern=/\./
// console.log(pattern.test('gmail.com'))




// 9-flags (modifiers)

