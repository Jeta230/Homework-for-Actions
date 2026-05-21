export class MethodsClass {

    findSmallestNumber(num1: number, num2: number, num3: number): number {

        let smallest = num1;

        if (num2 < smallest) {
            smallest = num2;
        }

        if (num3 < smallest) {
            smallest = num3;
        }

        return smallest;
    }

    computeAverage(num1: number, num2: number, num3: number): number {

        return (num1 + num2 + num3) / 3;
    }

    sumOfDigits(number: number): number {

        let sum = 0;

        while (number > 0) {

            sum += number % 10;

            number = Math.floor(number / 10);
        }

        return sum;
    }
}