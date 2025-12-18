type Props = {
  title: string;
};

export default function StudentHeader({ title }: Props) {
  return <h1>{title}</h1>;
}