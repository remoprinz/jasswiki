import { GetStaticPaths, GetStaticProps } from 'next';
import texte from '@/data/i18n/en.json';
import { pfadeDer, propsDer, UebersetzteSeite } from '@/components/wissen/UebersetzteSeite';

export default UebersetzteSeite;

export const getStaticPaths: GetStaticPaths = async () => ({ paths: pfadeDer('en', texte), fallback: false });

export const getStaticProps: GetStaticProps = async ({ params }) => propsDer('en', texte, params?.pfad as string[]);
