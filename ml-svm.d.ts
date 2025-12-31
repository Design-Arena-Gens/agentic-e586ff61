declare module 'ml-svm' {
  export default class SVM {
    constructor(options?: {
      C?: number;
      kernel?: 'linear' | 'rbf' | 'polynomial' | 'sigmoid';
      gamma?: number;
      degree?: number;
      coef0?: number;
      epsilon?: number;
      tol?: number;
      shrinking?: boolean;
      cacheSize?: number;
    });

    train(X: number[][], y: number[]): void;
    predict(X: number[][]): number[];
  }
}
