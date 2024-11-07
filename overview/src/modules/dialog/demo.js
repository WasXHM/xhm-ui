import React, { useState, useCallback } from 'react';

import { Button, Dialog, useDialog, useConfirmDialog } from 'xhm-ui';

const Demo1 = () => {
    const [toggle, setToggle] = useState(false);
    const [confirmEnable, setConfirmEnable] = useState(false);

    const showDialog = useCallback(() => {
        setToggle(true);
    }, []);

    const handleConfirm = useCallback(() => {
        setToggle(false);
    }, []);

    const handleCancel = useCallback(() => {
        setToggle(false);
    }, []);

    const handleClosed = useCallback(() => {
        setToggle(false);
    }, []);

    return (
        <div>
            <Button onClick={showDialog}>Open Dialog</Button>
            <Dialog
                title="基本对话框"
                toggle={toggle}
                confirmEnable={confirmEnable}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
                hideFooter
            >
                <p style={{ width: 500 }}>Some contents...</p>
            </Dialog>
        </div>
    );
};

const Code1 = `
import React, { useState, useCallback } from 'react';
import { Modal, Button } from 'xhm-ui';

const App = () => {
    const [toggle, setToggle] = useState(false);
    const [confirmEnable, setConfirmEnable] = useState(false);

    const showDialog = useCallback(() => {
        setToggle(true);
    }, []);

    const handleConfirm = useCallback(() => {
        setToggle(false);
    },[]);

    const handleCancel = useCallback( () => {
        setToggle(false);
    }, []);

    const handleClosed = useCallback(() => {
        setToggle(false);
    }, [])

    return (
        <div>
            <Button onClick={showDialog}>Open Dialog</Button>
            <Dialog
                title="基本对话框"
                toggle={toggle}
                confirmEnable={confirmEnable}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
            >
                <p style={{ width: 500 }}>Some contents...</p>
            </Dialog>
        </div>
    );
};

ReactDOM.render(<App />, mountNode);
`;

const Demo2 = () => {
    const [toggle, setToggle] = useState(false);
    const showDialog = () => {
        setToggle(true);
    };

    const handleConfirm = () => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 2000);
        });
    };

    const handleCancel = () => {
        setToggle(false);
    };

    const handleClosed = () => {
        setToggle(false);
    };

    return (
        <div>
            <Button onClick={showDialog}>confirm异步关闭对话框with Promise</Button>
            <Dialog
                title="confirm异步关闭对话框with Promise"
                toggle={toggle}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
            >
                <p>Some contents...</p>
            </Dialog>
        </div>
    );
};

//   confirmEnable: PropTypes.bool,

const Code2 = `
import React, { useState } from 'react';
import { Modal, Button } from 'xhm-ui';

const App = () => {
    const [toggle, setToggle] = useState(false);
    const showDialog = () => {
        setToggle(true);
      };

      const handleConfirm = () => {
          return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
              }, 2000);
          })
      };

      const handleCancel = () => {
           setToggle(false);
      };

      const handleClosed = () => {
            setToggle(false);
      };

    return (
        <div>
            <Button onClick={showDialog}>confirm异步关闭对话框with Promise</Button>
            <Dialog
                title='confirm异步关闭对话框with Promise'
                toggle={toggle}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
            >
                   <p>Some contents...</p>
            </Dialog>
        </div>
    );
}

ReactDOM.render(<App />, mountNode);
`;

const Demo3 = () => {
    const [toggle, setToggle] = useState(false);
    const showDialog = () => {
        setToggle(true);
    };

    const handleConfirm = () => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('false', false);
                resolve(false); //false 阻止关闭对话框
            }, 2000);
        });
    };

    const handleCancel = () => {
        setToggle(false);
    };

    const handleClosed = () => {
        setToggle(false);
    };

    return (
        <div>
            <Button onClick={showDialog}>confirm异步阻止关闭对话框with Promise</Button>
            <Dialog
                title="confirm异步阻止关闭对话框with Promise"
                toggle={toggle}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
            >
                <p>Some contents...</p>
            </Dialog>
        </div>
    );
};

const Code3 = `
import React, { useState } from 'react';
import { Modal, Button } from 'xhm-ui';

const App = () => {
    const [toggle, setToggle] = useState(false);
    const showDialog = () => {
        setToggle(true);
      };

      const handleConfirm = () => {
          return new Promise((resolve) => {
            setTimeout(() => {
                console.log('false',false)
                resolve(false); //false 阻止关闭对话框
              }, 2000);
          })
      };

      const handleCancel = () => {
           setToggle(false);
      };

      const handleClosed = () => {
            setToggle(false);
      };

    return (
        <div>
            <Button onClick={showDialog}>confirm异步阻止关闭对话框with Promise</Button>
            <Dialog
                title='confirm异步阻止关闭对话框with Promise'
                toggle={toggle}
                onCancel={handleCancel}
                onClosed={handleClosed}
                onConfirm={handleConfirm}
            >
                <p>Some contents...</p>
            </Dialog>
        </div>
    );
}

ReactDOM.render(<App />, mountNode);
`;

const Demo4 = () => {
    const [open, close, Dialog] = useDialog({
        title: 'Basic',
        toggle: false,
        onConfirm: function () {
            return new Promise(function (resolve) {
                setTimeout(function () {
                    return resolve({});
                }, 3000);
            });
        },
        render: function () {
            return (
                <div>
                    <div>Content</div>
                </div>
            );
        }
    });

    const [openConfirm, closeConfirm, ConfirmDialog] = useConfirmDialog();

    const triggerOpenConfirm1 = function () {
        openConfirm({
            title: '是否确认激活这个应用 UPM ?',
            message: '应用 UPM 激活后可调用已授权的数据资源，是否继续？',
            confirmText: '删除ABC',
            cancelText: '取消ABC',
            icon: <span className="info-icon iconfont cuicon-calendar"></span>,
            onConfirm: function () {
                console.log('--- CONFIRMED UPM --- ');
            },
            onCancel: function () {
                console.log('--- CANCEL UPM --- ');
            }
        });
    };

    const triggerOpenConfirm2 = function () {
        openConfirm({
            title: '是否确认激活这个应用 DataPlatform ?',
            message: '应用 DataPlatform 激活后可调用已授权的数据资源，是否继续？',
            onConfirm: function () {
                console.log('--- CONFIRMED DataPlatform --- ');
            }
        });
    };

    return (
        <div>
            <Button onClick={open}>Open Dialog</Button>
            <Button onClick={triggerOpenConfirm1}>Open ConfirmDialog</Button>
            <Button onClick={triggerOpenConfirm2}>
                Open Other ConfirmDialog With the sameInstance{' '}
            </Button>
            {Dialog}
            {ConfirmDialog}
        </div>
    );
};

const Code4 = `
import React, { useState } from 'react';
import { useDialog, useConfirmDialog } from 'xhm-ui';

const App = () => {
    const [open, close, Dialog] = useDialog({
        title: 'Basic',
        toggle:false,
        onConfirm: function () {
            return new Promise(function (resolve) {
                setTimeout(function () {
                    return resolve({});
                }, 3000);
            });
        },
        render: function () {
            return (
                <div>
                    <div>Content</div>
                </div>
            );
        }
    });

    const [openConfirm, closeConfirm, ConfirmDialog] = useConfirmDialog();

    const triggerOpenConfirm1 = function () {
        openConfirm({
            title: '是否确认激活这个应用 UPM ?',
            message: '应用 UPM 激活后可调用已授权的数据资源，是否继续？',
            confirmText:'删除',
            cancelText:'取消',
            icon: <span className="info-icon iconfont cuicon-calendar"></span>,
            onConfirm: function () {
                console.log('--- CONFIRMED UPM --- ');
            }
        });
    };

    const triggerOpenConfirm2 = function () {
        openConfirm({
            title: '是否确认激活这个应用 DataPlatform ?',
            message: '应用 DataPlatform 激活后可调用已授权的数据资源，是否继续？',
            onConfirm: function () {
                console.log('--- CONFIRMED DataPlatform --- ');
            }
        });
    };

    return (
        <div>
            <Button onClick={open}>Open Dialog</Button>
            <Button onClick={triggerOpenConfirm1}>Open ConfirmDialog</Button>
            <Button onClick={triggerOpenConfirm2}>Open Other ConfirmDialog With the sameInstance </Button>
            {Dialog}
            {ConfirmDialog}
        </div>
    );
}

ReactDOM.render(<App />, mountNode);
`;

export default [
    {
        title: '基本',
        component: <Demo1 />,
        info: '第一个对话框, 如果回调不变，用useCallback提高性能',
        codeTxt: Code1
    },
    {
        title: '异步关闭对话框',
        component: <Demo2 />,
        info: '回调函数需要返回Promsie实例',
        codeTxt: Code2
    },
    {
        title: '异步阻止关闭对话框',
        component: <Demo3 />,
        info: '回调函数返回Promsie 且 resolve(false)时， 阻止关闭对话框。',
        codeTxt: Code3
    },
    {
        title: '使用hooks的方式',
        component: <Demo4 />,
        info: (
            <pre>
                {`参数详情见api, 传入的参数若需在特别的时机手动控制修改， 请定义相应的state并传入config
[open, close, Dialog] = useDialog(config: {
    title: string,
    toggle: bool,
    onCancel: func,
    onClosed: func,
    onConfirm: func,
    confirmEnable: bool,
    render: (node: ReactNode) => ReactNode,
    className: string
})

[openConfirm, closeConfirm, DialogConfirm] = useConfirmDialog(config:{
    title: string,
    message: string,
    toggle: bool,
    onCancel: func,
    onClosed: func,
    onConfirm: func,
    confirmEnable: bool,
    className: string
});
考虑到Confirm Dialog使用场景多，需变动的内容少， 故提供 openConfirm(config:{
    title: string,
    message: string,
    toggle: bool,
    onCancel: func,
    onClosed: func,
    onConfirm: func,
    confirmEnable: bool,
    className: string
})的方式， 在每次打开对话框时，通过传入新的配置动态改变对话框的内容，以复用同一个对话框实例
            `}
            </pre>
        ),
        codeTxt: Code4
    }
];
