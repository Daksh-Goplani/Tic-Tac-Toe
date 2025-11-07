import React, { useRef, useState } from 'react'
import './tictactoe.css'
import circle_icon from '../assets/circle.png'
import cross_icon from '../assets/cross.png'

let data = ['', '', '', '', '', '', '', '', '']

const TicTakToe = () => {
    const [count, setCount] = useState(0)
    const [lock, setLock] = useState(false)
    const titleRef = useRef(null)

    const box1 = useRef(null)
    const box2 = useRef(null)
    const box3 = useRef(null)
    const box4 = useRef(null)
    const box5 = useRef(null)
    const box6 = useRef(null)
    const box7 = useRef(null)
    const box8 = useRef(null)
    const box9 = useRef(null)

    let boxArr = [box1, box2, box3, box4, box5, box6, box7, box8, box9]

    const toggle = (e, num) => {
        if (lock || data[num] !== '') return;

        // Set player symbol
        if (count % 2 === 0) {
            e.target.innerHTML = `<img src='${cross_icon}'>`;
            data[num] = 'x';
        } else {
            e.target.innerHTML = `<img src='${circle_icon}'>`;
            data[num] = 'o';
        }
        setCount(count + 1);

        // Check for a winner or draw
        checkWin();
    };

    const checkWin = () => {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
            [0, 4, 8], [2, 4, 6]           // diagonals
        ];

        for (let pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (data[a] && data[a] === data[b] && data[a] === data[c]) {
                won(data[a]);
                return;
            }
        }

        // ✅ If all boxes filled and no winner → draw
        if (data.every((cell) => cell !== '')) {
            draw();
        }
    };

    const won = (winner) => {
        setLock(true)
        if (winner === 'x') {
            titleRef.current.innerHTML = `Congratulations: <img src='${cross_icon}'> Wins`
        }
        else {
            titleRef.current.innerHTML = `Congratulations: <img src='${circle_icon}'> Wins`
        }
    }

    const reset = () => {
        setLock(false)
        data = ['', '', '', '', '', '', '', '', '']
        titleRef.current.innerHTML = 'Tic Tac Toe Created With <span>React</span>'
        boxArr.map((e) => {
            e.current.innerHTML = ''
        })
    }

    const draw = () => {
        setLock(true)
        titleRef.current.innerHTML = `It's a Draw!`
    }

    return (
        <div className='container'>
            <h1 className="title" ref={titleRef}>Tic Tac Toe Created With <span>React</span></h1>
            <div className="board">
                <div className="row1">
                    <div className="boxes" ref={box1} onClick={(e) => { toggle(e, 0) }} ></div>
                    <div className="boxes" ref={box2} onClick={(e) => { toggle(e, 1) }} ></div>
                    <div className="boxes" ref={box3} onClick={(e) => { toggle(e, 2) }} ></div>
                </div>
                <div className="row2">
                    <div className="boxes" ref={box4} onClick={(e) => { toggle(e, 3) }} ></div>
                    <div className="boxes" ref={box5} onClick={(e) => { toggle(e, 4) }} ></div>
                    <div className="boxes" ref={box6} onClick={(e) => { toggle(e, 5) }} ></div>
                </div>
                <div className="row3">
                    <div className="boxes" ref={box7} onClick={(e) => { toggle(e, 6) }} ></div>
                    <div className="boxes" ref={box8} onClick={(e) => { toggle(e, 7) }} ></div>
                    <div className="boxes" ref={box9} onClick={(e) => { toggle(e, 8) }} ></div>
                </div>
            </div>
            <button className="reset" onClick={() => { reset() }}>Reset</button>
        </div>
    )
}

export default TicTakToe
