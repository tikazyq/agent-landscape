import { t } from "../shared";
import Tracker from "./Tracker";

export default function Predictions({lang}) {
  return (
    <section className="refresh-section" aria-labelledby="scorecard-title">
      <h2 id="scorecard-title">{t({en:"Predictions Scorecard",zh:"预测成绩单"}, lang)}</h2>
      <Tracker lang={lang}/>
    </section>
  );
}
