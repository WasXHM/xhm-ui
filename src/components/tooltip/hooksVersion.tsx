import React, { useCallback, useState } from 'react';
import { checkEllipsis } from './../../utils';
import Popup from './../popup';

type TooltipTypes = {
  panelHold?: boolean,
  children: React.ReactElement,
  offset: Record<string, any>,
  visible?: boolean, //调试时使用
  mode: string,
};

export default (props: TooltipTypes) => {
  const { 
    children, 
    visible: propVisible, 
    mode,
    ...resProps 
  } = props;
  const [visible, setVisible] = useState<boolean | undefined>(propVisible);

  const onEnter = useCallback((triggerEleDom: HTMLDivElement) => {
          let visible = true;
          if (mode === 'auto') {
              visible = checkEllipsis(triggerEleDom);
          }
          setVisible(visible);
  }, [mode]);

  const onVisibleChange = useCallback((v: boolean) => {
    console.log('onVisibleChange',v)
        setVisible(v);
  }, []);

  const popUpvisible = propVisible === undefined ? visible : propVisible;
  return <Popup {...resProps} 
  onEnter={onEnter}
  onVisibleChange={onVisibleChange} 
  visible={popUpvisible} >{children}</Popup>
}