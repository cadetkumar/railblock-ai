export type DataSource = 'generated' | 'sih99' | 'railway_real';

export const getDataSource = (): DataSource => {
  const source = process.env.DATA_SOURCE || 'generated';
  if (['generated', 'sih99', 'railway_real'].includes(source)) {
    return source as DataSource;
  }
  return 'generated';
};

export const isSih99Source = () => getDataSource() === 'sih99';
export const isGeneratedSource = () => getDataSource() === 'generated';
