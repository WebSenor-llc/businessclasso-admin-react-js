const numberToWords = (num) => {
    const units = [
        'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
        'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
    ];

    const tens = [
        '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
    ];

    const scales = ['', 'Thousand', 'Lakh', 'Crore'];

    const convertLessThanOneThousand = (number) => {
        let result = '';

        if (number % 100 < 20) {
            result = units?.[number % 100];
            number = Math.floor(number / 100);
        } else {
            result = units?.[number % 10];
            number = Math.floor(number / 10);

            result = tens?.[number % 10] + (result !== '' ? ' ' + result : '');
            number = Math.floor(number / 10);
        }

        if (number !== 0) {
            result = units?.[number] + ' Hundred' + (result !== '' ? ' ' + result : '');
        }

        return result;
    };

    const convert = (num) => {
        if (num === 0) {
            return 'Zero Rupees';
        }

        let integerPart = Math.floor(num);
        let decimalPart = Math.round((num - integerPart) * 100);

        let result = '';
        let scaleIndex = 0;

        while (integerPart > 0) {
            if (integerPart % 1000 !== 0) {
                const words = convertLessThanOneThousand(integerPart % 1000);
                result = words + (words !== '' ? ' ' + scales?.[scaleIndex] + ' ' + result : '');
            }
            integerPart = Math.floor(integerPart / 1000);
            scaleIndex++;
        }

        result = result.trim() + ' Rupees';

        if (decimalPart > 0) {
            result += ` and ${convertLessThanOneThousand(decimalPart)} Paise`;
        }

        return result.trim();
    };

    return convert(num);
};

export default numberToWords;
