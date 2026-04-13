import "./Results.css";

const Results =() => {
    return (
        <div className="results">
            <div className="resultado">
            <p className="titulo">Your Result</p>

            <div className="circulo">
                <p><h1>76</h1></p>
                <span>of 100</span>
            </div>
            <h2>Great</h2>
            <p className="texto">You scored higher than 65% of the people who have taken these tests.</p>
            </div>

            <div className="summary">
                <h3>Summary</h3>
                <div className="item reaction">
  <div className="left">
    <img src="/icon-reaction.svg" alt="reaction" />
    <span>Reaction</span>
  </div>

  <div className="right">
    <span className="score">80</span>
    <span className="total"> / 100</span>
  </div>
</div>

            <div className="item memory">
  <div className="left">
    <img src="/icon-memory.svg" alt="memory" />
    <span>Memory</span>
  </div>

  <div className="right">
    <span className="score">92</span>
    <span className="total"> / 100</span>
  </div>
</div>

            <div className="item verbal">
  <div className="left">
    <img src="/icon-verbal.svg" alt="verbal" />
    <span>Verbal</span>
  </div>


  <div className="right">
    <span className="score">61</span>
    <span className="total"> / 100</span>
  </div>
</div>

            <div className="item visual">
  <div className="left">
    <img src="/icon-visual.svg" alt="visual" />
    <span>Visual</span>
  </div>

  <div className="right">
    <span className="score">80</span>
    <span className="total"> / 100</span>
  </div>
</div>

            <button className="btn">Continue</button>
            </div>
        </div>
    );
};
export default Results;