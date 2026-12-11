import _extends from "@babel/runtime/helpers/esm/extends";
import _objectWithoutPropertiesLoose from "@babel/runtime/helpers/esm/objectWithoutPropertiesLoose";
const _excluded = ["type", "disabled", "loading", "size", "className", "onClick", "children", "icon"];
import React, { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './theme/default.css';
const propTypes = {
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  type: PropTypes.string,
  size: PropTypes.string,
  style: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onSubmit: PropTypes.func,
  icon: PropTypes.string
};
const Button = props => {
  const type = props.type,
    disabled = props.disabled,
    isLoading = props.loading,
    size = props.size,
    className = props.className,
    onClick = props.onClick,
    children = props.children,
    icon = props.icon,
    reset = _objectWithoutPropertiesLoose(props, _excluded);
  const _useState = useState(false),
    stateLoading = _useState[0],
    setStateLoading = _useState[1];
  const loading = stateLoading || isLoading;
  const handleClick = useCallback(e => {
    if (disabled || loading) {
      return;
    }
    if (!onClick || typeof onClick !== 'function') return;
    // TODO 感觉这段没必要写在这儿，直接写个 HOC 或者 hooks 封装一下就好
    const result = onClick(e);
    if (result && result instanceof Promise) {
      setStateLoading(true);
      result.finally(() => {
        setStateLoading(false);
      });
    }
    return result;
  }, [disabled, loading, onClick]);
  const classes = classNames('xhm-btn', ['tiny', 'large'].includes(size) ? "size-" + size : null, ['primary', 'cancel', 'text'].includes(type) ? "type-" + type : null, {
    disabled,
    loading: stateLoading
  }, className);
  return /*#__PURE__*/React.createElement("div", _extends({}, reset, {
    className: classes,
    onClick: handleClick
  }), loading ? /*#__PURE__*/React.createElement("div", {
    className: "iconfont cuicon-loadingOuter"
  }) : null, icon ? /*#__PURE__*/React.createElement("span", {
    className: "xhm-btn-left-icon iconfont cuicon-" + icon
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: "label"
  }, children));
};
Button.propTypes = propTypes;
export default Button;
//# sourceMappingURL=index.js.map