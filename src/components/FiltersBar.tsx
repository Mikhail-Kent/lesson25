type FiltersState = {};

type Props = {
  onChange: (f: FiltersState) => void;
};

export default function FiltersBar({ onChange }: Props) {
  return <div>Фильтры здесь</div>;
}