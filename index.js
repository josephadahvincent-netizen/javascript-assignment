

let student1 = { name: 'mr A', age: 18, score: 55, attendance: 90, classes: 'senior form one' };

let student2 = { name: 'mr AB', age: 18, score: 70, attendance: 45, classes: 'senior form one' };

let student3 = { name: 'mr B', age: 19, score: 78, attendance: 65, classes: 'senior form two' };

let student4 = { name: 'mr BA', age: 19, score: 65, attendance: 75, classes: 'senior form two' };

let student5 = { name: 'mr c', age: 20, score: 40, attendance: 90, classes: 'senior form three' };

console.log(`Student: ${student1.name}`);
switch (student1.classes) {
    case 'senior form one':
        console.log('you are not eligible to be a prefect');
        console.log('your in senior form one')
        break;
    case 'senior form two':
        console.log('you are an aspiring prefectship candidate');
        console.log('you are in senior form two')
        break;
    case 'senior form three':
        console.log('you are now eligible for prefectship');
        console.log('your in senior form three')
        break;
    default:
        console.log('you are not in a senior form yet');
};

console.log(`score: ${student1.score}`);
switch (student1.score) {
    case 55:
        console.log('pass');
        break;
};

console.log(`Student: ${student2.name}`);
switch (student2.classes) {
    case 'senior form one':
        console.log('you are not eligible to be a prefect');
        console.log('your in senior form one')
        break;
    case 'senior form two':
        console.log('you are an aspiring prefectship candidate');
        console.log('you are in senior form two')
        break;
    case 'senior form three':
        console.log('you are now eligible for prefectship');
        break;
    default:
        console.log('you are not in a senior form yet');
};

console.log(`score: ${student2.score}`); {
    switch (student2.score) {
        case 70:
            console.log('good');
            break;
    }
};
console.log('your in senior form three')
console.log(`Student: ${student3.name}`);
switch (student3.classes) {
    case 'senior form one':
        console.log('you are not eligible to be a prefect');
        console.log('your in senior form one')
        break;
    case 'senior form two':
        console.log('you are an aspiring prefectship candidate');
        console.log('you are in senior form two')
        break;
    case 'senior form three':
        console.log('you are now eligible for prefectship');
        console.log('your in senior form three')
        break;
    default:
        console.log('you are not in a senior form yet');
};

console.log(`score: ${student3.score}`); {
    switch (student3.score) {
        case 78:
            console.log('very good');
            break;
    }
};

console.log(`Student: ${student4.name}`);
switch (student4.classes) {
    case 'senior form one':
        console.log('you are not eligible to be a prefect');
        console.log('your in senior form one')
        break;
    case 'senior form two':
        console.log('you are an aspiring prefectship candidate');
        console.log('you are in senior form two')
        break;
    case 'senior form three':
        console.log('you are now eligible for prefectship');
        console.log('your in senior form three')
        break;
    default:
        console.log('you are not in a senior form yet');
};

console.log(`score: ${student4.score}`); {
    switch (student4.score) {
        case 65:
            console.log('good');
            break;
    }
};

console.log(`Student: ${student5.name}`);
switch (student5.classes) {
    case 'senior form one':
        console.log('you are not eligible to be a prefect');
        console.log('your in senior form one')
        break;
    case 'senior form two':
        console.log('you are an aspiring prefectship candidate');
        console.log('you are in senior form two')
        break;
    case 'senior form three':
        console.log('you are now eligible for prefectship');
        console.log('your in senior form three')
        break;
    default:
        console.log('you are not in a senior form yet');
}

console.log(`score: ${student5.score}`); {
    switch (student5.score) {
        case 40:
            console.log('fail');
            break;
    }
};


