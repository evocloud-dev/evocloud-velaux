import React, { useState } from 'react';
import './index.less';
import { Dropdown, Menu } from '@alifd/next';
import { useTranslation } from 'react-i18next';
import { TbLanguage } from 'react-icons/tb';

import { getLanguage } from '../../utils/common';
import type { Language } from '../../utils/common';

const languages: Array<{ code: Language; label: string; now: string }> = [
  { code: 'en', label: 'English', now: '(Now)' },
  { code: 'fr', label: 'Français', now: '(Actuelle)' },
];

const SwitchLanguage = () => {
  const { i18n } = useTranslation();
  const [current, setCurrent] = useState<Language>(getLanguage());
  return (
    <Dropdown trigger={<TbLanguage size="18" />}>
      <Menu>
        {languages.map(({ code, label, now }) => (
          <Menu.Item
            key={code}
            onClick={() => {
              i18n.changeLanguage(code);
              localStorage.setItem('lang', code);
              setCurrent(code);
            }}
          >
            {label} {current === code ? now : ''}
          </Menu.Item>
        ))}
      </Menu>
    </Dropdown>
  );
};
export default SwitchLanguage;
