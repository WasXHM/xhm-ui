import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';
import Input from './../form/input';

const Piece = function (props) {
    const { className, children, onDelete, ...reset } = props;

    return (
        <span className={classes({ [className]: true, 'xhm-piece': true, 'with-delete-icon': !!onDelete })} {...reset}>
            {children}
            {onDelete && (
                <span className="xhm-piece-delete" onClick={onDelete}>
                    <span className="iconfont cuicon-cancel" />
                </span>
            )}
        </span>
    );
};

Piece.propTypes = {
    className: PropTypes.string,
    onDelete: PropTypes.func,
    children: PropTypes.node.isRequired
};

export const PieceList = function (props) {
    const { deleteAble, addAble, onChange, options: propsOptions } = props;
    let [ options, setOptions ] = useState(propsOptions);
    let [ addMode, setAddMode ] = useState(false);
    let [ addPieceTxt, setAddPieceTxt ] = useState('');
    const propsOptionsRef = useRef(propsOptions);
    propsOptionsRef.current = propsOptions;
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    useEffect(function () {
        setOptions(currentOptions =>
            currentOptions !== propsOptions ? propsOptions : currentOptions
        );
    }, [propsOptions]);

    useEffect(function () {
        if (options !== propsOptionsRef.current) {
            const currentOnChange = onChangeRef.current;
            currentOnChange &&
                typeof currentOnChange === 'function' &&
                currentOnChange(options);
        }
    }, [options]);

    let pieceOptions = (options || []).map(opt => {
        if (opt && typeof opt === 'object') {
            let id = opt.id || opt.value;
            let name = opt.name || opt.label;
            return { id, name, origOpt: opt };
        } else {
            return {
                id: opt, name: opt.toString(), 
                origOpt: opt
            };
        }
    });

    let deletePiece = function (targetOptId) {
        let newPieceOptions = pieceOptions.filter(opt => opt.id !== targetOptId);
        setOptions(newPieceOptions.map(opt => opt.origOpt));
    };

    let addPiece = function () {
        setOptions([].concat(options).concat([ addPieceTxt ]));
        setAddPieceTxt('');
        setAddMode(false);
    };

    return (
        <div className='xhm-piece-list'>
            { pieceOptions && pieceOptions.length > 0 && pieceOptions.map(opt => <Piece key={opt.id} onDelete={deleteAble ? function () { deletePiece(opt.id); } : null}>{opt.name}</Piece>) }
            { addAble && !addMode && <span className="iconfont cuicon-add_form add-piece-icon" onClick={function () { setAddMode(true); }} /> }
            { addAble && addMode && <Input size="tiny" value={addPieceTxt} onChange={setAddPieceTxt} onEnter={addPiece} /> }
        </div>
    );
};

PieceList.propTypes = {
    deleteAble: PropTypes.bool,
    addAble: PropTypes.bool,
    onChange: PropTypes.func,
    options: PropTypes.array
};

export default Piece;
