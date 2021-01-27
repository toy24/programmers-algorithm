const solution = (id) => {
  const newId = id.toLowerCase() // step1
      .match(/[a-z0-9\-_.]+/g).join('') // step2
      .replace(/\.{2,}/g, '.') // step3
      .replace(/^\.|\.$/, '') // step4
      .replace(/^$/, 'a') // step5
      .substr(0, 15).replace(/\.$/, ''); // step6
    
  return newId.length <= 2 ? newId + newId.slice(-1).repeat(3 - newId.length) : newId;
}

module.exports = solution;
