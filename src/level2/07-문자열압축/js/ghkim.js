function solution(s) {
  var answer = s.length;
  var loop_count = s.length/2;
  for (var i = 1; i<= loop_count; i++) {
      var new_arr = [];
      var arr_str = s.split('');
      var new_s = '';
      while(arr_str.length) new_arr.push(arr_str.splice(0,i));
      new_arr = new_arr.map(x=> x.join(''));
       for (var j = 0; j< new_arr.length; j++) {
           var start_j = j;
           while(new_arr[j] === new_arr[j+1]) {
               j++;
           }
           var count = j - start_j + 1;
           
           if (count > 1) {
               new_s += count;
           } 
           new_s += new_arr[j];
       }
      answer = new_s.length < answer ? new_s.length : answer;
  }

  return answer;
}

module.exports = solution;