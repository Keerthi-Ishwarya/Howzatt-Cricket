function save() {
    const team1 = document.getElementById("team1name").value;
    const team2 = document.getElementById("team2name").value;
    const tosswinner = document.getElementById("tosswinner").value;
    const tossdecision = document.getElementById("tossdecision").value;
    const numovers = document.getElementById("overs").value;
    let innings = 1;

    localStorage.setItem("numovers", numovers);
    localStorage.setItem("team1", team1);
    localStorage.setItem("team2", team2);
    localStorage.setItem("tosswinner", tosswinner);
    localStorage.setItem("tossdecision", tossdecision);
    localStorage.setItem("inningchecktodo", true);

    if (tosswinner == "Team 1") {
        console.log("tosswinner team1");
        if (tossdecision == "Bat") {
            console.log("tossdecision bat");
            localStorage.setItem("team1is", true);
            console.log(localStorage.getItem("team1is"));
        } else {
            localStorage.setItem("team1is", false);
            console.log(localStorage.getItem("team1is"));
        }
    } else {
        console.log("tosswinner team2");
        if (tossdecision == "Bat") {
            localStorage.setItem("team1is", false);
            console.log(localStorage.getItem("team1is"));
        } else {
            localStorage.setItem("team1is", true);
        }
    }

    let currentstriker = prompt("Enter Strike batter's name:");
    let currentnonstriker = prompt("Enter Non-strike batter's name:");
    let currentbowler = prompt("Enter first Bowler's name");
    if (!currentstriker || !currentnonstriker || !currentbowler) {
        alert("All player names are required!");
        return;
    }
    localStorage.setItem("currentstriker", currentstriker);
    localStorage.setItem("currentnonstriker", currentnonstriker);
    localStorage.setItem("currentbowler", currentbowler);
    localStorage.setItem("innings", innings);
    
    window.location.href = "live.html";
}

let ballsover = 0;
let overscompleted = 0;
console.log("initial", overscompleted);
let team1bowlers = {};
let team1batters = {};
let team2bowlers = {};
let team2batters = {};

let currentbowler = "";
let currentstriker = "";
let currentnonstriker = "";

function addteam1batters(name) {
    team1batters[name] = {
        Runs: 0,
        balls: 0,
        fours: 0,
        six: 0,
        sr: 0
    };
}

function addteam1bowlers(name) {
    team1bowlers[name] = {
        overs: 0,
        maidens: 0,
        runs: 0,
        runsinitial: 0,
        wickets: 0,
        er: 0,
    };
}

function addteam2batters(name) {
    team2batters[name] = {
        Runs: 0,
        balls: 0,
        fours: 0,
        six: 0,
        sr: 0
    };
}

function addteam2bowlers(name) {
    team2bowlers[name] = {
        overs: 0,
        maidens: 0,
        runs: 0,
        runsinitial: 0,
        wickets: 0,
        er: 0,
    };
}

function getTotalRuns(batters) {
    return Object.values(batters).reduce((sum, b) => sum + (b.Runs || 0), 0);
}

function updateruns(run) {
    updateLiveHeading();
    currentstriker = localStorage.getItem("currentstriker");
    currentnonstriker = localStorage.getItem("currentnonstriker");
    currentbowler = localStorage.getItem("currentbowler");

    let batter, nonbatter, bowbow;

    if (localStorage.getItem("team1is") === "true") {
        if (!team1batters[currentstriker]) addteam1batters(currentstriker);
        if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
        if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
        batter = team1batters[currentstriker];
        nonbatter = team1batters[currentnonstriker];
        bowbow = team2bowlers[currentbowler];
    } else {
        if (!team2batters[currentstriker]) addteam2batters(currentstriker);
        if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
        if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
        batter = team2batters[currentstriker];
        nonbatter = team2batters[currentnonstriker];
        bowbow = team1bowlers[currentbowler];
    }

    batter.Runs += run;
    batter.balls += 1;
    ballsover += 1;

    if (run === 4) batter.fours += 1;
    if (run === 6) batter.six += 1;

    batter.sr = ((batter.Runs / batter.balls) * 100).toFixed(2);
    bowbow.runs += run;

    if (run === 1 || run === 3) {
        let temp = currentstriker;
        currentstriker = currentnonstriker;
        currentnonstriker = temp;
        localStorage.setItem("currentstriker", currentstriker);
        localStorage.setItem("currentnonstriker", currentnonstriker);
    }

    document.getElementById("sbat").innerText = currentstriker;
    document.getElementById("nsbat").innerText = currentnonstriker;

    document.getElementById("runs").innerText = batter.Runs;
    document.getElementById("balls").innerText = batter.balls;
    document.getElementById("srate").innerText = batter.sr;
    document.getElementById("4").innerText = batter.fours;
    document.getElementById("6").innerText = batter.six;

    document.getElementById("runs2").innerText = nonbatter.Runs;
    document.getElementById("balls2").innerText = nonbatter.balls;
    document.getElementById("srate2").innerText = nonbatter.sr;
    document.getElementById("42").innerText = nonbatter.fours;
    document.getElementById("62").innerText = nonbatter.six;

    saveGameState();

    if (ballsover === 6) {
        overscompleted = parseInt(localStorage.getItem("overscompleted")) || 0;
        overscompleted += 1;
        localStorage.setItem("overscompleted", overscompleted);
        bowbow.overs += 1;

        if (bowbow.overs == 1 && bowbow.runs == 0) {
            bowbow.maidens += 1;
        } else if (bowbow.runsinitial == bowbow.runs) {
            bowbow.maidens += 1;
        } else {
            bowbow.runsinitial = bowbow.runs;
        }

        inning2();
        if (localStorage.getItem("innings") === "2") {
            inningcheck();
        }
        updateLiveHeading();

        if (!endgame()) {
            let nextbowler = prompt("Enter new bowler's name:");
            if (nextbowler) {
                currentbowler = nextbowler;
                localStorage.setItem("currentbowler", currentbowler);
            }
        }

        if (localStorage.getItem("team1is") === "true") {
            if (!team1batters[currentstriker]) addteam1batters(currentstriker);
            if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
            if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
            batter = team1batters[currentstriker];
            nonbatter = team1batters[currentnonstriker];
            bowbow = team2bowlers[currentbowler];
        } else {
            if (!team2batters[currentstriker]) addteam2batters(currentstriker);
            if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
            if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
            batter = team2batters[currentstriker];
            nonbatter = team2batters[currentnonstriker];
            bowbow = team1bowlers[currentbowler];
        }

        bowbow.runsinitial = bowbow.runs;
        document.getElementById("bowler").innerText = currentbowler;

        ballsover = 0;
        localStorage.setItem("ballsover", ballsover);
    }

    const oversBowled = bowbow.overs + (ballsover / 6);
    bowbow.er = oversBowled > 0 ? (bowbow.runs / oversBowled).toFixed(2) : 0;

    document.getElementById("bovers").innerText = bowbow.overs;
    document.getElementById("maidens").innerText = bowbow.maidens;
    document.getElementById("runsbowler").innerText = bowbow.runs;
    document.getElementById("bwickets").innerText = bowbow.wickets;
    document.getElementById("erate").innerText = bowbow.er;

    saveGameState();

    if (localStorage.getItem("innings") === "2" && endgame()) {
        alert("GAME ENDED: Match concluded!");
        window.location.href = "summary.html";
        return;
    }

    updateLiveHeading();
}

function openscard() {
    localStorage.setItem("team1batters", JSON.stringify(team1batters));
    localStorage.setItem("team2bowlers", JSON.stringify(team2bowlers));
    localStorage.setItem("team2batters", JSON.stringify(team2batters));
    localStorage.setItem("team1bowlers", JSON.stringify(team1bowlers));
    window.location.href = "scorecard.html";
}

function wicket() {
    updateLiveHeading();
    let team1Wickets = parseInt(localStorage.getItem("team1Wickets")) || 0;
    let team2Wickets = parseInt(localStorage.getItem("team2Wickets")) || 0;

    if (localStorage.getItem("team1is") === "true") {
        team1Wickets += 1;
        localStorage.setItem("team1Wickets", team1Wickets);
        if (!team1batters[currentstriker]) addteam1batters(currentstriker);
        if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
        if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
        batter = team1batters[currentstriker];
        nonbatter = team1batters[currentnonstriker];
        bowbow = team2bowlers[currentbowler];
    } else {
        team2Wickets += 1;
        localStorage.setItem("team2Wickets", team2Wickets);
        if (!team2batters[currentstriker]) addteam2batters(currentstriker);
        if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
        if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
        batter = team2batters[currentstriker];
        nonbatter = team2batters[currentnonstriker];
        bowbow = team1bowlers[currentbowler];
    }

    bowbow.wickets += 1;
    batter.balls += 1;
    ballsover += 1;

    if ((localStorage.getItem("team1is") === "true" && team1Wickets < 10) ||
        (localStorage.getItem("team1is") !== "true" && team2Wickets < 10)) {
        let newBatter = prompt("Enter New Batter's Name:");
        if (newBatter) {
            currentstriker = newBatter;
            localStorage.setItem("currentstriker", currentstriker);
        }
    }

    saveGameState();

    if ((localStorage.getItem("team1is") === "true" && team1Wickets >= 10) ||
        (localStorage.getItem("team1is") !== "true" && team2Wickets >= 10)) {
        alert("GAME ENDED: All wickets taken!");
        window.location.href = "summary.html";
        return;
    }

    if (ballsover === 6) {
        overscompleted += 1;
        localStorage.setItem("overscompleted", overscompleted);
        bowbow.overs += 1;
        bowbow.er = bowbow.overs > 0 ? (bowbow.runs / bowbow.overs).toFixed(2) : 0;

        if (bowbow.overs == 1 && bowbow.runs == 0) {
            bowbow.maidens += 1;
        } else if (bowbow.runsinitial == bowbow.runs) {
            bowbow.maidens += 1;
        } else {
            bowbow.runsinitial = bowbow.runs;
        }

        inning2();
        if (localStorage.getItem("innings") === "2") {
            inningcheck();
        }

        if (!endgame()) {
            let nextbowler = prompt("Enter new bowler's name:");
            if (nextbowler) {
                currentbowler = nextbowler;
                localStorage.setItem("currentbowler", currentbowler);
            }
        }

        if (localStorage.getItem("team1is") === "true") {
            if (!team1batters[currentstriker]) addteam1batters(currentstriker);
            if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
            if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
            batter = team1batters[currentstriker];
            nonbatter = team1batters[currentnonstriker];
            bowbow = team2bowlers[currentbowler];
        } else {
            if (!team2batters[currentstriker]) addteam2batters(currentstriker);
            if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
            if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
            batter = team2batters[currentstriker];
            nonbatter = team2batters[currentnonstriker];
            bowbow = team1bowlers[currentbowler];
        }

        bowbow.runsinitial = bowbow.runs;
        document.getElementById("bowler").innerText = currentbowler;

        ballsover = 0;
        localStorage.setItem("ballsover", ballsover);
    }

    document.getElementById("sbat").innerText = currentstriker;
    document.getElementById("srate").innerText = batter.sr || 0;
    document.getElementById("balls").innerText = batter.balls || 0;
    document.getElementById("runs").innerText = batter.Runs || 0;
    document.getElementById("4").innerText = batter.fours || 0;
    document.getElementById("6").innerText = batter.six || 0;

    document.getElementById("bovers").innerText = bowbow.overs;
    document.getElementById("maidens").innerText = bowbow.maidens;
    document.getElementById("runsbowler").innerText = bowbow.runs;
    document.getElementById("bwickets").innerText = bowbow.wickets;
    document.getElementById("erate").innerText = bowbow.er;

    saveGameState();

    if (localStorage.getItem("innings") === "2" && endgame()) {
        alert("GAME ENDED: Match concluded!");
        window.location.href = "summary.html";
        return;
    }

    updateLiveHeading();
}

window.onload = function () {
    const page = window.location.pathname;

    ballsover = parseInt(localStorage.getItem("ballsover")) || 0;
    if (ballsover >= 6) ballsover = 0;
    overscompleted = parseInt(localStorage.getItem("overscompleted")) || 0;

    const team1 = localStorage.getItem("team1");
    const team2 = localStorage.getItem("team2");
    const numovers = localStorage.getItem("numovers");
    const tosswinner = localStorage.getItem("tosswinner");
    const tossdecision = localStorage.getItem("tossdecision");

    team1batters = JSON.parse(localStorage.getItem("team1batters")) || {};
    team1bowlers = JSON.parse(localStorage.getItem("team1bowlers")) || {};
    team2batters = JSON.parse(localStorage.getItem("team2batters")) || {};
    team2bowlers = JSON.parse(localStorage.getItem("team2bowlers")) || {};

    currentstriker = localStorage.getItem("currentstriker");
    currentnonstriker = localStorage.getItem("currentnonstriker");
    currentbowler = localStorage.getItem("currentbowler");

    if (page.includes("live.html")) {
        updateLiveHeading();
        let innings = localStorage.getItem("innings");
        currentstriker = localStorage.getItem("currentstriker");
        currentnonstriker = localStorage.getItem("currentnonstriker");
        currentbowler = localStorage.getItem("currentbowler");

        team1batters = JSON.parse(localStorage.getItem("team1batters")) || {};
        team1bowlers = JSON.parse(localStorage.getItem("team1bowlers")) || {};
        team2batters = JSON.parse(localStorage.getItem("team2batters")) || {};
        team2bowlers = JSON.parse(localStorage.getItem("team2bowlers")) || {};

        let batter, nonbatter, bowbow;

        if (localStorage.getItem("team1is") === "true") {
            if (!team1batters[currentstriker]) addteam1batters(currentstriker);
            if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
            if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
            batter = team1batters[currentstriker];
            nonbatter = team1batters[currentnonstriker];
            bowbow = team2bowlers[currentbowler];
        } else {
            if (!team2batters[currentstriker]) addteam2batters(currentstriker);
            if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
            if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
            batter = team2batters[currentstriker];
            nonbatter = team2batters[currentnonstriker];
            bowbow = team1bowlers[currentbowler];
        }

        document.getElementById("sbat").innerText = currentstriker;
        document.getElementById("nsbat").innerText = currentnonstriker;
        document.getElementById("bowler").innerText = currentbowler;

        document.getElementById("runs").innerText = batter.Runs;
        document.getElementById("balls").innerText = batter.balls;
        document.getElementById("srate").innerText = batter.sr;
        document.getElementById("4").innerText = batter.fours;
        document.getElementById("6").innerText = batter.six;

        document.getElementById("runs2").innerText = nonbatter.Runs;
        document.getElementById("balls2").innerText = nonbatter.balls;
        document.getElementById("srate2").innerText = nonbatter.sr;
        document.getElementById("42").innerText = nonbatter.fours;
        document.getElementById("62").innerText = nonbatter.six;

        document.getElementById("bovers").innerText = bowbow.overs;
        document.getElementById("maidens").innerText = bowbow.maidens;
        document.getElementById("runsbowler").innerText = bowbow.runs;
        document.getElementById("bwickets").innerText = bowbow.wickets;
        document.getElementById("erate").innerText = bowbow.er;

        updateLiveHeading();
    } else if (page.includes("scorecard.html")) {
        let team1is = localStorage.getItem("team1is");
        const team1 = localStorage.getItem("team1");
        const team2 = localStorage.getItem("team2");
        const team1batters = JSON.parse(localStorage.getItem("team1batters")) || {};
        const team1bowlers = JSON.parse(localStorage.getItem("team1bowlers")) || {};
        const team2batters = JSON.parse(localStorage.getItem("team2batters")) || {};
        const team2bowlers = JSON.parse(localStorage.getItem("team2bowlers")) || {};
        const team1battertable = document.getElementById("team1battertable");
        const team2battertable = document.getElementById("team2battertable");
        const team1bowlertable = document.getElementById("team1bowlertable");
        const team2bowlertable = document.getElementById("team2bowlertable");

        if (localStorage.getItem("innings") == "1") {
            if (localStorage.getItem("team1is") === "true") {
                renderBatters(team1batters, team1battertable);
                renderBowlers(team2bowlers, team2bowlertable);
            } else {
                renderBatters(team2batters, team2battertable);
                renderBowlers(team1bowlers, team1bowlertable);
            }
        } else if (localStorage.getItem("innings") == "2") {
            renderBatters(team2batters, team2battertable);
            renderBowlers(team1bowlers, team1bowlertable);
            renderBatters(team1batters, team1battertable);
            renderBowlers(team2bowlers, team2bowlertable);
        }

        document.getElementById("team1-name").innerText = team1;
        document.getElementById("team2-name").innerText = team2;

        function renderBatters(batters, table) {
            for (let player in batters) {
                let b = batters[player];
                let row = `<tr>
                    <td>${player}</td>
                    <td>${b.Runs}</td>
                    <td>${b.balls}</td>
                    <td>${b.fours}</td>
                    <td>${b.six}</td>
                    <td>${b.sr}</td>
                </tr>`;
                table.innerHTML += row;
            }
        }

        function renderBowlers(bowlers, table) {
            for (let player in bowlers) {
                let b = bowlers[player];
                let row = `<tr>
                    <td>${player}</td>
                    <td>${b.overs}</td>
                    <td>${b.maidens}</td>
                    <td>${b.runs}</td>
                    <td>${b.wickets}</td>
                    <td>${b.er}</td>
                </tr>`;
                table.innerHTML += row;
            }
        }
    } else if (page.includes("summary.html")) {
        console.log("Summary page loaded");

        const team1 = localStorage.getItem("team1") || "Team 1";
        const team2 = localStorage.getItem("team2") || "Team 2";
        const overs = parseInt(localStorage.getItem("numovers")) || 20;
        const team1is = localStorage.getItem("team1is") === "true";
        const team1batters = JSON.parse(localStorage.getItem("team1batters")) || {};
        const team2batters = JSON.parse(localStorage.getItem("team2batters")) || {};

        function getTotalRuns(batters) {
            return Object.values(batters).reduce((sum, b) => sum + (b.Runs || 0), 0);
        }

        function getTotalWickets(team) {
            if (team === "team1") {
                return parseInt(localStorage.getItem("team1Wickets")) || 0;
            } else {
                return parseInt(localStorage.getItem("team2Wickets")) || 0;
            }
        }

        const team1Runs = getTotalRuns(team1batters);
        const team2Runs = getTotalRuns(team2batters);
        const team1Wickets = getTotalWickets("team1");
        const team2Wickets = getTotalWickets("team2");

        let resultText = "Match result could not be determined.";
        try {
            if (!team1is) {
                if (team1Runs > team2Runs) {
                    resultText = `${team1} wins by ${team1Runs - team2Runs} runs!`;
                } else if (team2Runs > team1Runs) {
                    const ballsBowled = (parseInt(localStorage.getItem("overscompleted")) || 0) * 6 + (parseInt(localStorage.getItem("ballsover")) || 0);
                    const totalBalls = overs * 6;
                    const ballsLeft = totalBalls - ballsBowled;
                    const wicketsRemaining = 10 - team2Wickets;
                    resultText = `${team2} wins by ${wicketsRemaining} wickets (${ballsLeft} balls left)!`;
                } else {
                    resultText = `Match tied!`;
                }
            } else {
                if (team2Runs > team1Runs) {
                    resultText = `${team2} wins by ${team2Runs - team1Runs} runs!`;
                } else if (team1Runs > team2Runs) {
                    const ballsBowled = (parseInt(localStorage.getItem("overscompleted")) || 0) * 6 + (parseInt(localStorage.getItem("ballsover")) || 0);
                    const totalBalls = overs * 6;
                    const ballsLeft = totalBalls - ballsBowled;
                    const wicketsRemaining = 10 - team1Wickets;
                    resultText = `${team1} wins by ${wicketsRemaining} wickets (${ballsLeft} balls left)!`;
                } else {
                    resultText = `Match tied!`;
                }
            }
        } catch (e) {
            console.error("Error calculating result:", e);
        }

        document.getElementById("result").innerText = resultText;
        updateLiveHeading();
    }
};

function resetGame() {
    localStorage.clear();
    window.location.href = "setup.html";
}

function inning2() {
    let numovers = parseInt(localStorage.getItem("numovers")) || 20;
    let innings = localStorage.getItem("innings");
    let overscompleted = parseInt(localStorage.getItem("overscompleted")) || 0;

    if (numovers === overscompleted && innings === "1") {
        localStorage.setItem("innings", "2");
        localStorage.setItem("overscompleted", 0);
        localStorage.setItem("ballsover", 0);
        localStorage.setItem("inningchecktodo", "true");
        console.log("Inning2 started, reset overs:", { overscompleted: 0, ballsover: 0 });
    }

    updateLiveHeading();
}

function inningcheck() {
    if (localStorage.getItem("innings") === "2" && localStorage.getItem("inningchecktodo") === "true") {
        console.log("Switching innings, team1is before:", localStorage.getItem("team1is"));
        alert("Inning 2 has started!");
        currentstriker = prompt("Enter Strike batter's name:");
        currentnonstriker = prompt("Enter Non-strike batter's name:");
        currentbowler = prompt("Enter bowler's name:");
        if (!currentstriker || !currentnonstriker || !currentbowler) {
            alert("All player names are required!");
            return;
        }
        localStorage.setItem("currentstriker", currentstriker);
        localStorage.setItem("currentnonstriker", currentnonstriker);
        localStorage.setItem("currentbowler", currentbowler);
        if (localStorage.getItem("team1is") === "true") {
            localStorage.setItem("team1is", false);
        } else {
            localStorage.setItem("team1is", true);
        }
        console.log("team1is after:", localStorage.getItem("team1is"));
        overscompleted = 0;
        ballsover = 0;
        localStorage.setItem("overscompleted", overscompleted);
        localStorage.setItem("ballsover", ballsover);
        localStorage.setItem("inningchecktodo", false);
        saveGameState();
        console.log("Inningcheck reset overs:", { overscompleted, ballsover });
    }

    let batter, nonbatter, bowbow;
    if (localStorage.getItem("team1is") === "true") {
        if (!team1batters[currentstriker]) addteam1batters(currentstriker);
        if (!team1batters[currentnonstriker]) addteam1batters(currentnonstriker);
        if (!team2bowlers[currentbowler]) addteam2bowlers(currentbowler);
        batter = team1batters[currentstriker];
        nonbatter = team1batters[currentnonstriker];
        bowbow = team2bowlers[currentbowler];
    } else {
        if (!team2batters[currentstriker]) addteam2batters(currentstriker);
        if (!team2batters[currentnonstriker]) addteam2batters(currentnonstriker);
        if (!team1bowlers[currentbowler]) addteam1bowlers(currentbowler);
        batter = team2batters[currentstriker];
        nonbatter = team2batters[currentnonstriker];
        bowbow = team1bowlers[currentbowler];
    }

    document.getElementById("sbat").innerText = currentstriker;
    document.getElementById("nsbat").innerText = currentnonstriker;

    document.getElementById("runs").innerText = batter.Runs;
    document.getElementById("balls").innerText = batter.balls;
    document.getElementById("srate").innerText = batter.sr;
    document.getElementById("4").innerText = batter.fours;
    document.getElementById("6").innerText = batter.six;

    document.getElementById("runs2").innerText = nonbatter.Runs;
    document.getElementById("balls2").innerText = nonbatter.balls;
    document.getElementById("srate2").innerText = nonbatter.sr;
    document.getElementById("42").innerText = nonbatter.fours;
    document.getElementById("62").innerText = nonbatter.six;

    updateLiveHeading();
}

function updateLiveHeading() {
    const team1 = localStorage.getItem("team1");
    const team2 = localStorage.getItem("team2");
    const innings = localStorage.getItem("innings");
    const team1is = localStorage.getItem("team1is") === "true";
    const oversCompleted = parseInt(localStorage.getItem("overscompleted")) || 0;
    const currentBalls = ballsover;
    const currentOverStr = `${oversCompleted}.${currentBalls}`;

    const team1batters = JSON.parse(localStorage.getItem("team1batters")) || {};
    const team2batters = JSON.parse(localStorage.getItem("team2batters")) || {};

    const team1Score = Object.values(team1batters).reduce((sum, b) => sum + b.Runs, 0);
    const team2Score = Object.values(team2batters).reduce((sum, b) => sum + b.Runs, 0);

    const team1Wickets = parseInt(localStorage.getItem("team1Wickets")) || 0;
    const team2Wickets = parseInt(localStorage.getItem("team2Wickets")) || 0;

    let heading = "";

    if (innings === "1") {
        if (team1is) {
            heading = `${team1} ${team1Score}/${team1Wickets} (${currentOverStr}) vs. ${team2}`;
        } else {
            heading = `${team2} ${team2Score}/${team2Wickets} (${currentOverStr}) vs. ${team1}`;
        }
    } else {
        if (team1is) {
            heading = `${team1} ${team1Score}/${team1Wickets} (${currentOverStr}) vs. ${team2} ${team2Score}/${team2Wickets} (${localStorage.getItem("numovers")})`;
        } else {
            heading = `${team2} ${team2Score}/${team2Wickets} (${currentOverStr}) vs. ${team1} ${team1Score}/${team1Wickets} (${localStorage.getItem("numovers")})`;
        }
    }

    document.getElementById("teamheading").innerText = heading;
}

function endgame() {
    if (localStorage.getItem("innings") === "2") {
        const overscompleted = parseInt(localStorage.getItem("overscompleted")) || 0;
        const numovers = parseInt(localStorage.getItem("numovers")) || 20;
        const ballsover = parseInt(localStorage.getItem("ballsover")) || 0;
        const team1is = localStorage.getItem("team1is") === "true";
        const team1Runs = getTotalRuns(team1batters);
        const team2Runs = getTotalRuns(team2batters);
        const team1Wickets = parseInt(localStorage.getItem("team1Wickets")) || 0;
        const team2Wickets = parseInt(localStorage.getItem("team2Wickets")) || 0;

        const target = team1is ? getTotalRuns(team2batters) : getTotalRuns(team1batters);

        if (overscompleted >= numovers || (overscompleted === numovers - 1 && ballsover >= 6)) {
            localStorage.setItem("overscompleted", numovers);
            localStorage.setItem("ballsover", 0);
            return true;
        }

        if ((team1is && team1Runs > target) || (!team1is && team2Runs > target)) {
            return true;
        }

        if ((team1is && team1Wickets >= 10) || (!team1is && team2Wickets >= 10)) {
            return true;
        }
    }
    return false;
}

function saveGameState() {
    localStorage.setItem("team1batters", JSON.stringify(team1batters));
    localStorage.setItem("team2batters", JSON.stringify(team2batters));
    localStorage.setItem("team1bowlers", JSON.stringify(team1bowlers));
    localStorage.setItem("team2bowlers", JSON.stringify(team2bowlers));
    localStorage.setItem("currentstriker", currentstriker);
    localStorage.setItem("currentnonstriker", currentnonstriker);
    localStorage.setItem("currentbowler", currentbowler);
    localStorage.setItem("ballsover", ballsover);
    localStorage.setItem("overscompleted", overscompleted);
    localStorage.setItem("team1Wickets", localStorage.getItem("team1Wickets") || 0);
    localStorage.setItem("team2Wickets", localStorage.getItem("team2Wickets") || 0);
}