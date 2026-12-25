(function(){
// Card data. Plain JS so it can be sampled and proof-read outside the app.
// Two structures, both grammatical by construction:
//   greeting + observation  (two complete sentences, juxtaposed)
//   may your X be A and your Y be B

var GREETINGS = [
    'Merry Christmas.',
    'Wishing you a quiet Christmas.',
    'Merry Christmas, from a safe distance.',
    'Happy Christmas.',
    'Wishing you a peaceful Christmas.',
    'Merry Christmas, and condolences.',
    'Wishing you a Christmas with no surprises.',
    'Merry Christmas. I mean it. Mostly.',
    'Season\u2019s greetings, as they say in the office.',
    'Wishing you a Christmas exactly as loud as last year.',
    'Merry Christmas from all of us who could not make it.',
    'Wishing you a short Christmas.',
    'Merry Christmas. The card was free.',
    'Wishing you a Christmas with fewer opinions.',
    'Merry Christmas, and good luck with the seating.',
    'Wishing you a calm Christmas.',
    'Wishing you a Christmas that ends before eleven.',
    'Merry Christmas. I am saying it early so I can stop.',
    'Wishing you the merriest Christmas available at short notice.',
];

var OBSERVATIONS = [
    { t: 'The cake is at Amma\u2019s. The argument about who brings what starts now.', a: 2 },
    { t: 'I have come home. I will not say what time.', a: 1 },
    { t: 'The stew is hot. The advice is not short.', a: 3 },
    { t: 'Nobody has said you have become thin yet. Give it an hour.', a: 1 },
    { t: 'The car is fine. The job is fine. Everything is fine.', a: 1 },
    { t: 'I am still studying. Yes, still.', a: 1 },
    { t: 'Yes, I am still not married. No, nothing has changed since last year.', a: 1 },
    { t: 'You will ask about my marks. I have prepared a short statement.', a: 1 },
    { t: 'I have muted this group. I love you all.', a: 1 },
    { t: 'This group will receive the same photo fourteen times today.', a: 1 },
    { t: 'We will meet for ten minutes and talk for two hours.', a: 1 },
    { t: 'You are the only relative I chose.', a: 1 },
    { t: 'Fifteen years of friendship and you still owe me forty rupees.', a: 1 },
    { t: 'Same bench, different backs.', a: 1 },
    { t: 'I will call you at 1 AM and you will answer.', a: 1 },
    { t: 'Midnight mass was long. The breakfast was worth it.', a: 3 },
    { t: 'I have brought my appetite and no opinions about the seating.', a: 3 },
    { t: 'The generator is louder than the carols.', a: 1 },
    { t: 'The star outside the house is still up from last year.', a: 1 },
    { t: 'Somebody has already eaten the nuts off the cake. We know who.', a: 2 },
    { t: 'There is one chair short and nobody will sit in it.', a: 1 },
    { t: 'The good plates are out. Do not touch the good plates.', a: 3 },
    { t: 'The neighbours came at eight. They are still here.', a: 1 },
    { t: 'The beef fry is gone. It is not yet nine.', a: 3 },
    { t: 'There is a second cake. Nobody is to know about the second cake.', a: 2 },
    { t: 'The cousins are here. The wifi has left.', a: 1 },
    { t: 'Every photo tonight will be taken by three people at once.', a: 1 },
    { t: 'Somebody\u2019s child is playing the same song on a keyboard.', a: 1 },
    { t: 'The prayer before food will be longer than the food.', a: 3 },
    { t: 'You said you were not coming. Your chair is ready.', a: 1 },
    { t: 'The dog has been wished Merry Christmas by everyone.', a: 1 },
    { t: 'Someone has arrived with a guitar. It is being tuned.', a: 1 },
    { t: 'The sweets are in the tin nobody can open.', a: 2 },
    { t: 'The plum cake is dense. That is not a complaint.', a: 2 },
    { t: 'There is one aunt who will ask about my salary. You know the one.', a: 1 },
    { t: 'I have been asked what I am doing with my life. Twice. Before tea.', a: 1 },
    { t: 'The carols are on a speaker now. The singers have retired.', a: 1 },
    { t: 'The appam is soft. The children are not quiet.', a: 3 },
    { t: 'The stew has been reheated twice and improved both times.', a: 3 },
    { t: 'Somebody has brought a cake from a bakery. It has been forgiven.', a: 2 },
    { t: 'The seating has been arranged. The seating will be rearranged.', a: 1 },
    { t: 'The uncle who asks about marks has arrived early.', a: 1 },
    { t: 'There are four kinds of payasam and one opinion about each.', a: 3 },
    { t: 'Everyone is leaving at ten. Nobody is leaving at ten.', a: 1 },
    { t: 'The last two guests are the relatives who live next door.', a: 1 },
    { t: 'We lit the star and the fuse. Only the star was necessary.', a: 1 },
    { t: 'The firecrackers were small. The noise was not.', a: 1 },
    { t: 'You will be told to eat more. You will eat more.', a: 3 },
    { t: 'The good chair has been given to someone who did not ask.', a: 1 },
    { t: 'The dog has been given cake. The dog is now a problem.', a: 2 },
    { t: 'The car is blocked by six other cars and one scooter.', a: 1 },
    { t: 'We are out of ice and it is somehow my fault.', a: 1 },
    { t: 'The church was full. The parking was fuller.', a: 1 },
    { t: 'The choir was excellent. The microphone was not.', a: 1 },
    { t: 'You will be hugged by someone you have not met.', a: 1 },
    { t: 'The cousins have a plan. The plan involves the terrace.', a: 1 },
    { t: 'There is a group photo planned. Two people will be looking away.', a: 1 },
    { t: 'The cake has been cut by the oldest person present, as is law.', a: 2 },
    { t: 'The first slice went to a child who did not want it.', a: 2 },
    { t: 'Somebody said we must do this more often. Nobody agreed.', a: 1 },
    { t: 'The relatives are leaving. The relatives are still here.', a: 1 },
    { t: 'The last of the stew is being defended by one person.', a: 3 },
    { t: 'There is a rumour of a second round of cake.', a: 2 },
    { t: 'The chairs have been stacked. Someone is still sitting.', a: 1 },
    { t: 'I have been asked when I am getting married. The answer has not changed.', a: 1 },
    { t: 'You asked if I have a plan. I have a plan.', a: 1 },
    { t: 'The tyre pressure has not been checked. It will be checked. Not today.', a: 1 },
    { t: 'The wifi password has been given to eleven people.', a: 1 },
    { t: 'Everyone has agreed on the menu and nobody has agreed on the time.', a: 3 },
    { t: 'There is one more gift than there are people. It has been noted.', a: 1 },
];

var FOODS = [
    { t: 'cake', a: 2, adjs: ['dense', 'warm', 'generous', 'sweet', 'better than last year', 'in good quantity'] },
    { t: 'plum cake', a: 2, adjs: ['dense', 'generous', 'sweet', 'better than last year', 'in good quantity'] },
    { t: 'appam', a: 3, adjs: ['soft', 'hot', 'fresh', 'plentiful', 'better than last year'] },
    { t: 'stew', a: 3, adjs: ['hot', 'generous', 'better than last year', 'in good quantity'] },
    { t: 'beef fry', a: 3, adjs: ['hot', 'plentiful', 'generous', 'better than last year'] },
    { t: 'payasam', a: 3, adjs: ['sweet', 'plentiful', 'cold', 'better than last year', 'in good quantity'] },
    { t: 'puttu', a: 3, adjs: ['soft', 'hot', 'fresh', 'plentiful'] },
    { t: 'biriyani', a: 3, adjs: ['hot', 'generous', 'plentiful', 'better than last year'] },
    { t: 'fish curry', a: 3, adjs: ['hot', 'generous', 'better than last year', 'in good quantity'] },
    { t: 'avial', a: 3, adjs: ['fresh', 'generous', 'better than last year'] },
    { t: 'tea', a: 3, adjs: ['hot', 'strong', 'sweet', 'on time'] },
    { t: 'coffee', a: 3, adjs: ['hot', 'strong', 'sweet', 'on time'] },
    { t: 'sweets', a: 2, adjs: ['plentiful', 'sweet', 'fresh', 'better than last year'] },
    { t: 'bananas', a: 3, adjs: ['fresh', 'plentiful', 'ripe'] },
];

var RELATIVES = [
    { t: 'relatives', states: ['few', 'quiet', 'brief', 'elsewhere', 'patient', 'well', 'in a good mood'] },
    { t: 'cousins', states: ['few', 'quiet', 'brief', 'patient', 'well', 'in a good mood', 'asleep'] },
    { t: 'uncles', states: ['brief', 'quiet', 'elsewhere', 'patient', 'well', 'in a good mood', 'asleep'] },
    { t: 'aunts', states: ['brief', 'quiet', 'elsewhere', 'patient', 'well', 'in a good mood'] },
    { t: 'neighbours', states: ['quiet', 'elsewhere', 'patient', 'well', 'asleep', 'on time'] },
    { t: 'guests', states: ['few', 'quiet', 'patient', 'well', 'on time', 'in a good mood'] },
    { t: 'children', states: ['quiet', 'seated', 'patient', 'calm', 'asleep', 'well'] },
    { t: 'group chat', states: ['quiet', 'silent', 'brief', 'calm', 'patient'] },
    { t: 'choir', states: ['quiet', 'on time', 'brief', 'well'] },
    { t: 'dog', states: ['quiet', 'calm', 'asleep', 'well', 'elsewhere'] },
];



function makeCard() {
    if (Math.random() < 0.4) {
        const food = FOODS[Math.floor(Math.random() * FOODS.length)];
        const good = food.adjs[Math.floor(Math.random() * food.adjs.length)];
        const rel = RELATIVES[Math.floor(Math.random() * RELATIVES.length)];
        const state = rel.states[Math.floor(Math.random() * rel.states.length)];
        return {
            text: `Merry Christmas. May your ${food.t} be ${good} and your ${rel.t} be ${state}.`,
            a: food.a,
        };
    }
    const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    const observation = OBSERVATIONS[Math.floor(Math.random() * OBSERVATIONS.length)];
    return { text: `${greeting} ${observation.t}`, a: observation.a };
}

window.makeCard = makeCard;

})();
