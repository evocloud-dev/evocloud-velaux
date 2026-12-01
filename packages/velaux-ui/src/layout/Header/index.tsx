import React, { Component } from 'react';
import './index.less';
import { Button, Dialog, Dropdown } from '@alifd/next';
import { connect } from 'dva';
import { Link, routerRedux } from 'dva/router';
import {
  AiOutlineCode,
  AiOutlineLogout,
  AiOutlineMenuFold,
  AiOutlineMenuUnfold,
  AiOutlineQuestionCircle,
} from 'react-icons/ai';

// EvoCloud's lockups (evocloud.dev/branding): the light one for the sidebar,
// which is white by default; the dark variant, with white lettering, for a
// sidebar customised dark; the shield for the minimised rail. They carry their
// own colours, so none is filtered.
import logo from '../../assets/evocloud/evocloud-logo-dark.svg';
import logoDark from '../../assets/evocloud/evocloud-logo.svg';
import logoMark from '../../assets/evocloud/evocloud-mark.svg';
import { logout } from '../../api/authentication';
import { loadCustomisation } from '../../api/customisation';
import type { Customisation } from '../../services/CustomisationService';
import { customisationService } from '../../services/CustomisationService';
import { isLight, sidebarTheme } from '../../utils/theme';
import { If } from '../../components/If';
import Permission from '../../components/Permission';
import SwitchLanguage from '../../components/SwitchButton/index';
import { Translation } from '../../components/Translation';
import i18n from '../../i18n';
import type { AddonBaseStatus, Config, SystemInfo, LoginUserInfo } from '@velaux/data';
import { locale } from '../../utils/locale';
import CloudShell from '../CloudShell';

import { LayoutMode, Workspace } from '@velaux/data';
import { Dispatch } from 'redux';
import { menuService } from '../../services/MenuService';
import classNames from 'classnames';

type Props = {
  dispatch: Dispatch;
  mode: LayoutMode;
  userInfo?: LoginUserInfo;
  systemInfo?: SystemInfo;
  show?: boolean;
  enabledAddons?: AddonBaseStatus[];
  currentWorkspace?: Workspace;
  // collapsed minimises the sidebar to its icons.
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  children?: React.ReactNode;
};

type State = {
  platformSetting: boolean;
  grafanaConfigs?: Config[];
  workspaces: Workspace[];
  customisation: Customisation;
};

@connect((store: any) => {
  return { ...store.user, ...store.cloudshell, ...store.addons };
})
class Header extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      platformSetting: false,
      workspaces: [],
      customisation: customisationService.get(),
    };
  }

  unsubscribe?: () => void;

  componentDidMount() {
    this.loadSystemInfo();
    this.loadUserInfo();
    this.loadEnabledAddons();
    this.unsubscribe = customisationService.subscribe((customisation) => this.setState({ customisation }));
    loadCustomisation();
  }

  componentWillUnmount() {
    this.unsubscribe?.();
  }

  loadWorkspaces = () => {
    const { userInfo } = this.props;
    menuService.loadPluginMenus().then(() => {
      this.setState({
        workspaces: menuService.loadWorkspaces(userInfo),
      });
    });
  };

  loadSystemInfo = () => {
    this.props.dispatch({
      type: 'user/getSystemInfo',
    });
  };

  loadEnabledAddons = () => {
    this.props.dispatch({
      type: 'addons/getEnabledAddons',
      payload: {},
    });
  };

  loadUserInfo = () => {
    this.props.dispatch({
      type: 'user/getLoginUserInfo',
      callback: () => {
        this.loadWorkspaces();
      },
    });
  };

  onLogout = () => {
    const signOut = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      this.props.dispatch(
        routerRedux.push({
          pathname: '/login',
        })
      );
    };
    // Ends the session on the server too; the browser signs out whether or not that succeeds.
    logout().finally(signOut);
  };

  checkEnabledAddon = (addonName: string) => {
    const { enabledAddons } = this.props;
    if (!enabledAddons) {
      return false;
    }
    const addonNames = enabledAddons.map((addon) => {
      return addon.name;
    });
    if (addonNames.includes(addonName)) {
      return true;
    }
    return false;
  };

  onOpenCloudShell = () => {
    if (!this.checkEnabledAddon('cloudshell')) {
      Dialog.alert({
        title: i18n.t('CloudShell feature is not enabled').toString(),
        content: i18n.t('You must enable the CloudShell addon').toString(),
        locale: locale().Dialog,
        footer: (
          <Button
            type="secondary"
            onClick={() => {
              this.props.dispatch(
                routerRedux.push({
                  pathname: '/addons/cloudshell',
                })
              );
            }}
          >
            <Translation>Go to enable</Translation>
          </Button>
        ),
      });
      return;
    }
    this.props.dispatch({
      type: 'cloudshell/open',
    });
  };

  render() {
    const { show, userInfo, children, onToggleCollapsed } = this.props;
    const admin = this.state.workspaces.find((ws) => ws.name === 'admin');
    // The admin screens open from the user's menu rather than the sidebar.
    const adminMenus =
      admin && userInfo ? menuService.loadMenus(admin, userInfo).flatMap((section) => section.menus) : [];
    const collapsed = !!this.props.collapsed;
    const { customisation } = this.state;
    const theme = sidebarTheme(customisation.sidebarColor, customisation.accentColor);
    // EvoCloud's sidebar is white unless a colour is customised.
    const light = customisation.sidebarColor ? isLight(customisation.sidebarColor) : true;
    const wordmark = customisation.logoURL || (light ? logoDark : logo);
    const logoSrc = collapsed ? customisation.iconURL || logoMark : wordmark;
    const userName = userInfo?.alias ? userInfo.alias : userInfo?.name;

    return (
      <div className={classNames('layout-sidebar', { collapsed })} style={theme as React.CSSProperties}>
        <div className="sidebar-brand">
          <Link to="/" className="sidebar-logo" title={'EvoCloud — Built for Secure Intranet Cloud'}>
            <img
              src={logoSrc}
              className={classNames({
                'sidebar-logo-plate': !collapsed && customisation.logoURL && !light,
              })}
            />
          </Link>
          <div
            className="sidebar-collapse"
            title={i18n.t(collapsed ? 'Expand' : 'Minimise').toString()}
            onClick={onToggleCollapsed}
          >
            {collapsed ? <AiOutlineMenuUnfold size={18} /> : <AiOutlineMenuFold size={18} />}
          </div>
        </div>

        <div className="sidebar-menu">{children}</div>

        <div className="sidebar-footer">
          <Permission request={{ resource: 'cloudshell', action: 'create' }}>
            <div className="sidebar-footer-item" title="Open Cloud Shell" onClick={this.onOpenCloudShell}>
              <AiOutlineCode size={18} />
              {!collapsed && (
                <span>
                  <Translation>Cloud Shell</Translation>
                </span>
              )}
            </div>
          </Permission>
          <a
            className="sidebar-footer-item"
            title="EvoCloud Documents"
            href="https://docs.evocloud.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AiOutlineQuestionCircle size={18} />
            {!collapsed && (
              <span>
                <Translation>Documentation</Translation>
              </span>
            )}
          </a>
          <div className="sidebar-footer-item sidebar-language">
            <SwitchLanguage />
            {!collapsed && (
              <span>
                <Translation>Language</Translation>
              </span>
            )}
          </div>
          <If condition={userInfo}>
            <Dropdown
              triggerType="hover"
              align="bl br"
              offset={[collapsed ? 18 : 22, 0]}
              trigger={
                <div className="sidebar-user" title={userName}>
                  <span className="sidebar-avatar">{(userName || '?').slice(0, 1).toUpperCase()}</span>
                  {!collapsed && <span className="sidebar-user-name">{userName}</span>}
                </div>
              }
            >
              <div className="user-flyout">
                <div className="user-flyout-head">
                  <span className="sidebar-avatar">{(userName || '?').slice(0, 1).toUpperCase()}</span>
                  <div>
                    <div className="user-flyout-name">{userName}</div>
                    {userInfo?.name && userInfo.name !== userName && (
                      <div className="user-flyout-sub">{userInfo.name}</div>
                    )}
                  </div>
                </div>
                {adminMenus.length > 0 && (
                  <div className="user-flyout-section">
                    <Translation>Admin</Translation>
                  </div>
                )}
                {adminMenus.map((menu) => (
                  <Link
                    key={menu.name}
                    to={menu.to}
                    className={classNames('user-flyout-item', { active: menu.active })}
                  >
                    {menu.icon}
                    <Translation>{menu.label}</Translation>
                  </Link>
                ))}
                <div className="user-flyout-divider" />
                <div className="user-flyout-item user-flyout-logout" onClick={this.onLogout}>
                  <AiOutlineLogout size={16} />
                  <Translation>Logout</Translation>
                </div>
              </div>
            </Dropdown>
          </If>
        </div>
        <If condition={show}>
          <CloudShell />
        </If>
        {(customisation.logoURL || customisation.iconURL) && (
          <a className="powered-by" href="https://www.evocloud.dev" target="_blank" rel="noopener noreferrer">
            <Translation>Powered by</Translation>
            <img src={logoMark} alt="" />
            EvoCloud
          </a>
        )}
      </div>
    );
  }
}

export default Header;
