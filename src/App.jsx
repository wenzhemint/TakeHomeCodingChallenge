import { TabPanel } from './components/TabPanel/TabPanel.jsx';

const tabs = [
  {
    id: 'lorem',
    label: 'Lorem ipsum',
    eyebrow: 'Lorem ipsum dolor sit amet',
    heading: 'consectetur adipiscing elit',
    paragraph:
      'Morbi non lacus nunc. Maecenas sit amet mattis nibh, volutpat semper odio. Nulla a mauris eu purus ultrices aliquam. Cras vel dignissim dolor. Aliquam vel mollis ligula. Mauris blandit vitae libero vel tincidunt.',
  },
  {
    id: 'quisque',
    label: 'Quisque at pretium',
    eyebrow: 'Quisque at pretium sem',
    heading: 'Suspendisse vehicula nisl',
    paragraph:
      'Donec suscipit ex eu faucibus laoreet. Nullam non neque mauris. Quisque molestie aliquam sem eget mattis. Integer efficitur nibh vitae arcu laoreet, ac pretium velit pulvinar.',
  },
  {
    id: 'nulla',
    label: 'Nulla facilisi',
    eyebrow: 'Nulla facilisi',
    heading: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    paragraph:
      'Sed sodales ante vel lectus vestibulum. Sed a quam ac magna luctus ornare. Praesent congue, ipsum vitae rhoncus dignissim, arcu erat placerat lorem, vitae gravida massa nibh id velit.',
  },
];

export function App() {
  return (
    <main className="page-shell">
      <section className="demo-stage" aria-labelledby="page-heading">
        <aside className="note" aria-label="Implementation note">
          Note: This UI functions
          <br />
          as a Tab
        </aside>

        <div className="intro">
          <p className="eyebrow" id="page-heading">
            Lorem ipsum dolor sit amet
          </p>
          <h1>consectetur adipiscing elit</h1>
          <p>
            Donec suscipit ex eu faucibus laoreet. Nullam non neque mauris.
            Quisque molestie aliquam sem eget mattis. Suspendisse vehicula nisl
            non quam imperdiet fringilla. Sed sodales ante vel lectus vestibulum.
          </p>
        </div>

        <TabPanel tabs={tabs} defaultTabId="nulla" />
      </section>
    </main>
  );
}
