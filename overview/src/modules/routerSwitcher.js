import React, { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { TranslateWrapper as Tw } from 'xhm-ui';
import routes, { rootRouters, categories } from './routes';

const renderMenu = (routeList, parentPath) => {
  parentPath = ''; //parentPath || ''
  console.log(parentPath);
  return (
    routeList &&
    routeList.length > 0 &&
    routeList.map((item, index) => {
      if (item.routes && item.routes.length > 0) {
        //如果有子节点，继续递归调用，直到没有子节点
        return (
          <NavLink to={parentPath + item.path} key={index} activeClassName="selected">
            <Tw>{item.title}</Tw>
            <object>{renderMenu(item.routes, parentPath + item.path)}</object>
          </NavLink>
        );
      }
      //没有子节点就返回当前的父节点
      if (item.abstruct) {
        return null;
      }
      return item.sort ? (
        <div className="sort-group-title" key={index}>
          <Tw>{item.title}</Tw>
        </div>
      ) : (
        <NavLink activeClassName="selected" to={parentPath + item.path} key={index}>
          <Tw>{item.title}</Tw>
        </NavLink>
      );
    })
  );
};

const renderNavMenu = function (routes) {
  return (
    routes &&
    routes.length > 0 &&
    routes.map((route, idx) => {
      return (
        <div className="slider-nav-container" key={idx}>
          {!route.abstruct && (
            <NavLink key={idx} to={route.path} activeClassName="selected">
              <Tw>{route.title}</Tw>
            </NavLink>
          )}
          {route.routes && route.routes.length > 0 && <div>{renderNavMenu(route.routes)}</div>}
        </div>
      );
    })
  );
};

// export default (function Sider() {
//   return <div className="slider">{renderNavMenu(routes)}</div>;
// });

export default function () {



    return (
        <div className="slider">
        {
            renderNavMenu(rootRouters)
        }
        {
            categories.map(category => {
                let innerRoutes = routes.filter(route => route.categoryId == category.id);
                return innerRoutes && innerRoutes.length > 0 ? (
                    <div key={category.id}>
                        <div className="category-title"> <Tw>{category.title}</Tw> </div>
                        <div className="category-routes-container slider-nav-container">
                        {
                            renderNavMenu(innerRoutes)
                        }
                        </div>
                    </div>
                ) : null;
            })
        }
        </div>
    );
}
