import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDom from 'react-dom';
import { classes, getPreBrotherNode } from './../../utils';

type PopupPortalPropTypes = {
    handler: HTMLDivElement,
    onMouseEnter?: React.MouseEventHandler<HTMLDivElement>,
    onMouseLeave?: React.MouseEventHandler<HTMLDivElement>,
    visible?: boolean,
    offset?: Record<string, any>,
    children: React.ReactElement,
    className?: string
};

const EDGE_RIGHT_OFFSET = 4;

const PopupPortal = (props: PopupPortalPropTypes) => {
    const {
      handler: handlerEle,
      offset,
      visible,
      children,
      onMouseEnter,
      onMouseLeave,
    } = props;
    if (!handlerEle) {
        return null;
    }

    const domRef = useRef<HTMLDivElement | null>(null);

    useEffect(function () {
        let domInstance = domRef.current;

        if (domInstance) {
            const handlerRect = handlerEle.getBoundingClientRect();
            const {
              top: relativeOffsetTop = 2,
              left: relativeOffsetLeft = 0
            } = offset || {};
            // const top = handlerRect.bottom + relativeOffsetTop + 'px';
            // const left = handlerRect.left + relativeOffsetLeft + 'px';
            let topPix = handlerRect.bottom + relativeOffsetTop;
            let leftPix = handlerRect.left + relativeOffsetLeft;

            let portalRect = domInstance.getBoundingClientRect();
            let portalRight = leftPix + portalRect.width;

            let containerRect = document.body.getBoundingClientRect();
            let containerRight = containerRect.right;

            if (portalRight > containerRight) {
                leftPix = handlerRect.left + relativeOffsetLeft - (portalRight - containerRight);

                leftPix = leftPix - EDGE_RIGHT_OFFSET;
            }

            domInstance.style.top = topPix + 'px';
            domInstance.style.left = leftPix + 'px';
        }
    }, []);

    return ReactDom.createPortal(
        <div
            ref={domRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={classes({ 'xhm-popup-portal': true })}
            style={{
                position: 'absolute',
                display: visible ? 'block' : 'none'
            }}
        >
            {children}
        </div>,
        document.body
    )
}

type PopupTypes = {
  panelHold?: boolean,
  children: React.ReactElement,
  offset: Record<string, any>,
  visible?: boolean,
  onEnter?: (e:any) => unknown,
  onLeave?: (e:number) => unknown;
  onVisibleChange?: (e:boolean) => unknown,
};

export default (props: PopupTypes) => {
    const {
      panelHold,
      children,
      offset,
      visible: propsVisible,
      onVisibleChange,
      onEnter,
      onLeave
    } = props;
    const domRef = useRef<HTMLDivElement | null>(null);
    const portalRef = useRef<React.ReactElement | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const holdDelayTime = useMemo(() => {
      return panelHold ? 500 : 10
    }, [panelHold]);
    const [visible, setVisible] = useState(propsVisible === undefined ? false : propsVisible);
    const dataRef = useRef<Record<string, unknown>>({});

    const triggerHanlderEnter = useCallback(() => {
      timerRef.current && clearTimeout(timerRef.current)
      if(onEnter) {
        return onEnter(dataRef.current.triggerEleDom);
      }
      setVisible(true);
      onVisibleChange && onVisibleChange(true);
    }, [onEnter, onVisibleChange]);

    const triggerHanlderLeave = useCallback(() => {
      if(onLeave) {
        return onLeave(holdDelayTime);
      }
      timerRef.current = setTimeout(() => {
          setVisible(false);
          onVisibleChange && onVisibleChange(false);
        }, holdDelayTime);
        return () => { timerRef.current && clearTimeout(timerRef.current) }
    }, [holdDelayTime, onLeave, onVisibleChange]);

    const triggerPopupEnter = useCallback(() => {
      if(panelHold) {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        setVisible(true);
        onVisibleChange && onVisibleChange(true);
       }

    }, [panelHold, onVisibleChange]);

    const triggerPopupLeave = useCallback(() => {
      timerRef.current = setTimeout(() => {
          setVisible(false);
          onVisibleChange && onVisibleChange(false);
      }, holdDelayTime);
      return () => { timerRef.current && clearTimeout(timerRef.current) }
    }, [holdDelayTime, onVisibleChange]);

    dataRef.current = {
      ...dataRef.current,
      triggerHanlderEnter,
      triggerHanlderLeave,
    }

    useEffect(() => {
      const {
        triggerHanlderEnter,
        triggerHanlderLeave,
      } = dataRef.current;
      const triggerEleDom = getPreBrotherNode(domRef.current);
      dataRef.current.triggerEleDom = triggerEleDom;
      if (!triggerEleDom) { return; }

      triggerEleDom?.addEventListener('mouseenter', triggerHanlderEnter);
      triggerEleDom?.addEventListener('mouseleave', triggerHanlderLeave);
      return () => {
        triggerEleDom.removeEventListener('mouseenter', triggerHanlderEnter);
        triggerEleDom.removeEventListener('mouseleave', triggerHanlderLeave);
      }
    }, []);

    useEffect(() => {
      if(propsVisible === undefined) { return; }
      setVisible(propsVisible);
    }, [propsVisible]);

    if(!portalRef.current && visible) {
          portalRef.current = <PopupPortal
          visible={visible}
          offset={offset}
          onMouseEnter={triggerPopupEnter}
          onMouseLeave={triggerPopupLeave}
          handler={dataRef.current.triggerEleDom as HTMLDivElement}
      >
          {children}
      </PopupPortal>
    }

    return (
        <>
            <span ref={domRef} style={{ display: 'none' }} />
            {visible && portalRef.current}
        </>
    );
}
