import reportWebVitals from './reportWebVitals';

describe('reportWebVitals function', () => {
  it('should call console.log with performance data', () => {
    const mockLog = jest.spyOn(console, 'log');
    reportWebVitals(mockPerformanceEntry);
    expect(mockLog).toHaveBeenCalledWith(mockPerformanceEntry);
  });
});

const mockPerformanceEntry = {
  toJSON: jest.fn(),
};
