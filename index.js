function createScore(){
    let  score=0;
    function increasePoints(points){
        score+=points;
        console.log(`+ ${points} pts`);
    }
    function decreasePoints(points){
        score-=points;
        console.log(`- ${points} pts`);
    }
    function getScore(){
        console.log(`Your overal Score is ${score}`);
    }
    return {increasePoints, decreasePoints, getScore};
}
const counter = createScore();
counter.decreasePoints(2);
counter.increasePoints(7);
counter.decreasePoints(9);
counter.increasePoints(15);
counter.getScore();