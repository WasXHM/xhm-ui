import React, { Component } from 'react';

var demoDataList = [
  {
    id: 'ID_001',
    value: 'ABABABAB'
  },
  {
    id: 'ID_002',
    value: 'CDCDCDCD'
  },
  {
    id: 'ID_003',
    value: 'EFEFEFEFEF'
  },
  {
    id: 'ID_004',
    value: 'GHHHHHFFFHH'
  },
  {
    id: 'ID_005',
    value: 'UIUUIIYIUIU'
  }
];

class ListItem extends Component {
  constructor(props) {
    super(props);
  }

  shouldComponentUpdate(newProps) {
    if (newProps.value === this.props.value) {
      return false;
    }
    return true;
  }

  render() {
    console.log('RENDER -: ', this.props.value);

    return (
      <div>
        <span>{this.props.value}</span>
      </div>
    );
  }
}

class ListDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.list = demoDataList;

    this.triggerChange = this.triggerChange.bind(this);
  }

  triggerChange() {
    this.state.list[2].value = 'MODEFIED';
    this.setState({ list: this.state.list });
  }

  render() {
    return (
      <div>
        {this.state.list &&
          this.state.list.map(item => <ListItem key={item.id} value={item.value} />)}

        <div>
          <span onClick={this.triggerChange}>Change</span>
        </div>
      </div>
    );
  }
}

// import React, { Component } from 'react';

function checkTargetInnerParent(target, parent) {
  var result = false;
  while (target && !result) {
    if (target == parent) {
      result = true;
    }
    target = target.parentNode;
  }
  return result;
}

function OutsideClickContainer(PureComponent) {
  return class outSideClickComponent extends Component {
    constructor(props) {
      super(props);
    }

    componentDidMount() {
      var containerEle = this.refs['J_containerId'];

      this.outsideClickFunc = e => {
        // 用一个变量存储是为了在 Unmounted 的时候 unbind 这个event
        if (!checkTargetInnerParent(e.target, containerEle)) {
          this.props.outsideClick &&
            typeof this.props.outsideClick == 'function' &&
            this.props.outsideClick();
        }
      };

      window.addEventListener('click', this.outsideClickFunc);
    }

    render() {
      return (
        <span ref="J_containerId">
          <PureComponent {...this.props} />
        </span>
      );
    }
  };
}

export default OutsideClickContainer(ListDemo);

// taskSum(1000,()=>{console.log(1)}).task(1200,()=>{console.log(2)}).task(1300,()=>{console.log(3)})，这里等待1s，打印1，之后等待1.2s，打印2，之后打印1.3s，打印3

// -- STEP 1: 明确参数， 以及返回值。
// taskSum 接受两个参数: 延迟时间， 回调函数， 返回一个对象， 对象有 task 方法，
// 这个task 方法同样接受两个参数， 返回一个相同类型的对象， 可以直接是自己。
function taskSumSkeleton(delayTime, callback) {
  var _taskFunc = {
    task: function (delayTime, callback) {
      return _taskFunc;
    }
  };

  return _taskFunc;
}

// -- STEP 2: 实现 taskSum 和 task 方法
// 方法1: 当前的延迟补上等上一次的延迟时间， 实现依次运行
function taskSumWithTimeouts(delayTime, callback) {
  var totalDelayTime = delayTime || 0;

  setTimeout(function () {
    callback();
  }, delayTime);

  var _taskFunc = {
    task: function (delayTime, callback) {
      // 当前的延迟补上等上一次的延迟时间， 才能依次运行
      totalDelayTime = totalDelayTime + delayTime;
      setTimeout(function () {
        callback();
      }, totalDelayTime);

      return _taskFunc;
    }
  };

  return _taskFunc;
}

// 方法2: Promise串行
function taskSumWithPromise(delayTime, callback) {
  var totalPromise = new Promise(function (resolve) {
    setTimeout(function () {
      callback();
      resolve();
    }, delayTime);
  });

  var _taskFunc = {
    task: function (delayTime, callback) {
      totalPromise = totalPromise.then(
        () =>
          new Promise(function (resolve) {
            setTimeout(function () {
              callback();
              resolve();
            }, delayTime);
          })
      );

      return _taskFunc;
    }
  };

  return _taskFunc;
}

// 找出arr中相加等于55的两个元素
var arr = [1, 21, 45, 44, 23, 75, 32, 34, 86, 9, 46];
var expSum = 55;

// 思路1 ： 两重遍历， 从第一个开始找， 判断余下的所有元素和第一个相加是否等于55， 如果是， 记录。
function findExpGroupBruteForce(arr, expSum) {
  var resultGroupArr = [];
  for (var i = 0; i < arr.length; i++) {
    var left = arr[i];
    for (var j = i + 1; j < arr.length; j++) {
      var right = arr[j];
      if (left + right == expSum) {
        resultGroupArr.push([left, right]);
      }
    }
  }
  return resultGroupArr;
}

// 思路2: 建立目标减数表，
// 1 期望与 54 配对， 则有 { 54: true, 34: true, 45: true  ... },
// 同时判断当前值是否在上述表中出现了， 出现则说明期望配对成功。
function findExpGroupWithMap(arr, expSum) {
  var mMap = {};
  var resultGroupArr = [];
  for (var i = 0; i < arr.length; i++) {
    // 先判断是为了防止出现 27.5 这种中间数先加进了 mMap 又用自己进行比较。
    if (mMap[arr[i]]) {
      resultGroupArr.push([arr[i], expSum - arr[i]]);
    }
    mMap[expSum - arr[i]] = true; // 防止元素是0
  }
  return resultGroupArr;
}

findExpGroupWithMap(arr, expSum);
