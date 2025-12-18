import { type Attempt, type TestItem, type TestMeta } from "../../types/testing";

type Props = {
  test: TestItem;
  lastAttempt?: Attempt | null;
};

export default function TestCard({ test, lastAttempt }: Props) {
  return (
    <div>
      <h3>{test.title}</h3>
      <p>{test.shortDescription}</p>
    </div>
  );
}