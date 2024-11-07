import React, { useEffect, useState } from 'react';
import { Button, Utils } from 'xhm-ui';

const { LimitAsyncGenerator, getLimitAsyncManagerState, setLimitAsyncCount, bindLimitAsyncFinishedAll } = Utils;

let fetch = function (url, body) {
    console.log('START - ', url, body);
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log('END - ', url, body);
            return resolve({ url, body }); 
        }, (2000 + Math.random() * 3000));
    });
};

let limitAsyncFetch = LimitAsyncGenerator(fetch);

let timeStepWidth = 30;

// let colorArr = [
//     'darkviolet',
//     'slateblue',
//     'dodgerblue',
//     'turquoise',
//     'gold',
//     'darkorange',
//     'rgb(43, 149, 179)',
//     'rgb(0, 0, 0)'
// ];

let colorArr = [
    '#1890ff',
    'rgba(24, 144, 255, 0.6)',
    'rgba(43, 149, 179, 0.6)'
];

export default function (props) {
    let [ statusLogMatrix, setStatusLogMatrix ] = useState(getLimitAsyncManagerState())

    let [ monitorStart, setMonitorStart ] = useState(false);
    let [ startDatetime, setStartDatetime ] = useState(null);
    let [ currentDatetime, setCurrentDatetime ] = useState(null);
    let [ endDatetime, setEndDatetime ] = useState(null);

    useEffect(function () {
        bindLimitAsyncFinishedAll(function () {
            // setMonitorStart(false);

            setEndDatetime(new Date());
        });
    }, []);

    let startFetch = function () {
        for (let i = 0; i < 100; i++) {
            limitAsyncFetch('F: ' + i);
        }
        if (!startDatetime) {
            setStartDatetime(new Date());
        }
        setMonitorStart(true);
    };

    useEffect(function () {
        if (monitorStart) {
            clearInterval(window['WatchMonitorIntervalFlag']);
            window['WatchMonitorIntervalFlag'] = setInterval(function () {
                setStatusLogMatrix([].concat(getLimitAsyncManagerState()));
                setCurrentDatetime(new Date());
            }, 50);
        } else {
            clearInterval(window['WatchMonitorIntervalFlag']);
            setStatusLogMatrix([]);
        }
    }, [ monitorStart ]);

    function getLogItemRect (log, logIdx) {
        let startDatetimeFlag = startDatetime; // endDatetime ? endDatetime : startDatetime;

        let leftTimeDiff = (log.startDatetime.getTime() - startDatetimeFlag.getTime()) / 1000;
        let logEndDatetime = log.endDatetime ? log.endDatetime : new Date();
        let widthTimeDiff = (logEndDatetime.getTime() - log.startDatetime.getTime()) / 1000;

        let background = colorArr[logIdx % colorArr.length];

        return { left: (leftTimeDiff * timeStepWidth) + 'px', width: (widthTimeDiff * timeStepWidth) + 'px', background }
    }

    let timeCostSeconds = (startDatetime && currentDatetime) ? ((endDatetime || currentDatetime).getTime() - startDatetime.getTime()) / 1000 : null;

    return (
        <div>
            <div style={{ paddingBottom: '20px' }}>LIMIT ASYNC FETCH</div>
            <div style={{ paddingBottom: '20px' }}>
                <Button onClick={function () { startFetch(); }}>START</Button>
                <Button onClick={function () { setLimitAsyncCount(6); }}>ADD SYNC COUNT</Button>
                <Button onClick={function () { setLimitAsyncCount(2); }}>DELETE SYNC COUNT</Button>
            </div>
            <div style={{ position: 'relative', paddingBottom: '20px' }}>
            {
                statusLogMatrix && statusLogMatrix.length > 0 && statusLogMatrix.map((statusLogs, idx) => (
                    <div key={idx} className="limit-fetch-pipe">
                    {
                        statusLogs && statusLogs.length > 0 && statusLogs.map((log, logIdx) => {
                            let { left, width, background } = getLogItemRect(log, logIdx);

                            return (
                                <div key={`${idx}_${logIdx}`} className="fetch-log-item" style={{ left: left, width: width, background: background }}>
                                    { log.data.args }
                                </div>
                            )
                        })
                    }
                    </div>
                ))
            }
            { startDatetime && <span className="time-start-flag">0S</span> }
            { timeCostSeconds && <span className="time-cost-flag" style={{ marginLeft: (timeCostSeconds * timeStepWidth) + 'px' }}>{timeCostSeconds}S</span> }
            </div>
        </div>
    );
}