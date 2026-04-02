// Given a time in 12-hour AM/PM format, convert it to military (24-hour) time.
// Note: - 12:00:00AM on a 12-hour clock is 00:00:00 on a 24-hour clock.
// - 12:00:00PM on a 12-hour clock is 12:00:00 on a 24-hour clock.

function timeConversion(s) {
    
    const code = s.slice(-2);
    
    let [h,m,sec] = s.slice(0,-2).split(':');
    
    if(code === 'PM'){
        if(h !== '12'){
            h = parseInt(h, 10)+ 12;
        }
    } else{
            if(h === '12'){
                h = '00'
            }
    }
    return `${h}:${m}:${sec}`
}