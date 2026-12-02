import { Select, Input, Button } from '@alifd/next';
import React from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

import Permission from '../../../../components/Permission';
import { Translation } from '../../../../components/Translation';
import i18n from '../../../../i18n';
import type { Env , Target } from '@velaux/data';
import { locale } from '../../../../utils/locale';
import '../../../ApplicationList/components/SelectSearch/index.less';
import type { ShowMode } from '../../../ApplicationList';

type Props = {
  targetList?: Target[];
  envs?: Env[];
  listApplication: (params: any) => void;
  onAddApplication: () => void;
  setLabelValue: (labels: string[]) => void;
  appLabels?: string[];
  labelValue?: string[];
  projectName?: string;
  showMode: ShowMode;
  setMode: (mode: ShowMode) => void;
};

type State = {
  targetValue: string;
  inputValue: string;
  envValue: string;
  labelValue: string[];
};

class SelectSearch extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      targetValue: '',
      envValue: '',
      inputValue: '',
      labelValue: [],
    };
    this.onChangeTarget = this.onChangeTarget.bind(this);
    this.handleChangName = this.handleChangName.bind(this);
    this.handleChangeLabel = this.handleChangeLabel.bind(this);
  }

  onChangeTarget(e: string) {
    this.setState(
      {
        targetValue: e,
      },
      () => {
        this.getApplications();
      }
    );
  }

  handleChangName(e: string) {
    this.setState({
      inputValue: e,
    });
  }

  onChangeEnv = (e: string) => {
    this.setState(
      {
        envValue: e,
      },
      () => {
        this.getApplications();
      }
    );
  };

  handleChangeLabel(value: string[]) {
    const { setLabelValue } = this.props;
    let label = value ? value : [];
    setLabelValue(label);
    this.setState(
      {
        labelValue: label,
      },
      () => {
        this.getApplications();
      }
    );
  }

  handleClickSearch = () => {
    this.getApplications();
  };

  getApplications = async () => {
    const { targetValue, inputValue, envValue } = this.state;
    const params = {
      targetName: targetValue,
      query: inputValue,
      env: envValue,
    };
    this.props.listApplication(params);
  };

  onCreateApplication = () => {
    this.setState({
      targetValue: '',
      envValue: '',
      inputValue: '',
    });
    this.props.onAddApplication();
  };

  render() {
    const { targetList, envs, projectName, showMode, labelValue, appLabels } = this.props;
    const { targetValue, inputValue, envValue } = this.state;
    const targetSource = targetList?.map((item) => {
      return {
        label: item.alias || item.name,
        value: item.name,
      };
    });

    const envSource = envs?.map((env) => {
      return {
        label: env.alias || env.name,
        value: env.name,
      };
    });

    const labelSource = appLabels?.map((item) => {
      return {
        label: item,
        value: item,
      };
    });

    return (
      <div className="app-filter-bar margin-top-20">
        <Input
          innerBefore={<AiOutlineSearch onClick={this.handleClickSearch} className="app-filter-bar-search-icon" />}
          hasClear
          placeholder={i18n.t('Search by name or description').toString()}
          onChange={this.handleChangName}
          onPressEnter={this.handleClickSearch}
          value={inputValue}
          className="app-filter-bar-search"
        />
        <Select
          locale={locale().Select}
          mode="single"
          label={i18n.t('Environment').toString()}
          placeholder={i18n.t('All').toString()}
          onChange={this.onChangeEnv}
          dataSource={envSource}
          className="app-filter-bar-select"
          hasClear
          value={envValue}
        />
        <Select
          locale={locale().Select}
          mode="single"
          label={i18n.t('Target').toString()}
          placeholder={i18n.t('All').toString()}
          onChange={this.onChangeTarget}
          dataSource={targetSource}
          className="app-filter-bar-select"
          hasClear
          value={targetValue}
        />
        <Select
          hasClear
          label={i18n.t('Labels').toString()}
          placeholder={i18n.t('All').toString()}
          onChange={this.handleChangeLabel}
          showSearch
          mode="multiple"
          value={labelValue}
          className="app-filter-bar-select labels"
          dataSource={labelSource}
        />
        <div className="app-filter-bar-actions">
          <div className="app-filter-bar-mode" role="group" aria-label="View">
            <button
              type="button"
              className={showMode == 'card' ? 'active' : ''}
              aria-pressed={showMode == 'card'}
              onClick={() => this.props.setMode('card')}
            >
              <Translation>Card</Translation>
            </button>
            <button
              type="button"
              className={showMode == 'table' ? 'active' : ''}
              aria-pressed={showMode == 'table'}
              onClick={() => this.props.setMode('table')}
            >
              <Translation>Table</Translation>
            </button>
          </div>
          <Permission
            request={{ resource: `project:${projectName}/application:*`, action: 'create' }}
            project={projectName}
          >
            <Button type="primary" onClick={this.onCreateApplication}>
              <Translation>New Application</Translation>
            </Button>
          </Permission>
        </div>
      </div>
    );
  }
}

export default SelectSearch;
