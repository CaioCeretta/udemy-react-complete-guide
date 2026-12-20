export default function Calculator({handleChange}) {
  return (
    <section id='user-input'>
      <div className='input-group'>
        <p>
          <label htmlFor='initial-investment'>Initial Investment</label>
          <input type='number' id='initial-investment' onChange={(event) => handleChange('initialInvestment', event.target.value)} />
        </p>

        <p>
          <label htmlFor='annual-investment'>Annual Investment</label>
          <input type='number' id='annual-investment' onChange={(event) => handleChange('annualInvestment', event.target.value)}/>
        </p>
      </div>

      <div className='input-group'>
        <p>
          <label htmlFor='expected-return'>Expected Return</label>
          <input type='number' id='expected-return' onChange={(event) => handleChange('expectedReturn', event.target.value)}/>
        </p>

        <p>
          <label htmlFor='duration'>Duration</label>
          <input type='text' id='duration' onChange={(event) => handleChange('duration', event.target.value)}/>
        </p>
      </div>
    </section>
  );
}
