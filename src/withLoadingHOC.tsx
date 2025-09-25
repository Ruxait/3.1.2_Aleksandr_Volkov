import { ComponentType } from 'react';
import { Loader } from './Loader';

export function withLoading<P extends object>(
  WrappedComponent: ComponentType<P>
) {
  return function WithLoadingComponent(props: P & { isLoading: boolean }) {
    const { isLoading, ...restProps } = props;

    if (isLoading) {
      return <Loader />;
    }

    return <WrappedComponent {...(restProps as P)} />;
  };
}
