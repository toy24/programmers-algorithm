process.stdin.setEncoding('utf8');
process.stdin.on('data', data => {
    const n = data.split(" ");
    const a = Number(n[0]), b = Number(n[1]);

    for (var j=0; j <b; j++) {
        console.log('*'.repeat(a));
    }
});

module.exports = solution;