interface Sampleprops {
  num1: number;
//   num2: number;
}

const Sample = ({ num1 }: Sampleprops) => {
  
  function distanceInWords(c: number): string {

     const kms = Math.floor(c)
     const metrs = (c -(Math.floor(c)))*1000

     return `distance is ${kms} kms and ${metrs} metrs `;
  }

  return <div>Samplessss= {distanceInWords(num1)}</div>;
};

export default Sample;
