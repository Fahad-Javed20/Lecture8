interface NavtacProps {
  num1: number;
//   num2: number;
}

const Navtac = ({ num1 }: NavtacProps) => {
  //   function add(a: number, b: number): number {
  //     return (a*10 + b)+1;
  //   }

  function centitofaren(c: number): number {
    return Math.round(1.8 * c + 32);
  }

  return <div>Navtac= {centitofaren(num1)}</div>;
};

export default Navtac;
