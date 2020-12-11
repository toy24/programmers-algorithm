function solution(bridge_length, weight, truck_weights) {
    var answer = 0;
    var current_bridge = new Array(bridge_length).fill(0);
    var total_weight = 0;
    while(truck_weights.length>0 || total_weight > 0){
        total_weight -= current_bridge.shift();
        current_bridge.push(0);
        if (total_weight + truck_weights[0] <= weight) {
            total_weight += truck_weights[0];
            current_bridge[current_bridge.length-1] = truck_weights[0];
            truck_weights.shift();
        } 
        answer++;
    }
    return answer;
}

module.exports = solution;