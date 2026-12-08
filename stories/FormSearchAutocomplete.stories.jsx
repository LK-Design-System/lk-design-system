import React from 'react';
import focusStyles from '../tokens/focus.css?raw';
import { userEvent, waitFor } from 'storybook/test';
import {
  AutoComplete,
  Combobox,
  Icon,
  SearchField,
  Input,
  TagInput,
} from '../src/index.js';
import {
  AutoCompleteCard as AutoCompleteCardStory,
  SearchFieldCard as SearchFieldCardStory,
} from './FormsFull.shared.jsx';
import { storyDescription } from './StoryGuide.shared.jsx';

const meta = {
  title: 'LDS Core/Components/Selection and Input/Search and Autocomplete',
  tags: ['autodocs'],
  parameters: {
    storyGuide: {
      storyId: 'lds-core-components-selection-and-input-search-and-autocomplete--search-and-autocomplete',
      eyebrow: 'Core / Search and Autocomplete',
      title: '검색과 제안은 사용자가 많은 후보에서 필요한 값을 빠르게 찾도록 돕습니다',
      description:
        '자유 검색어를 전송할 때는 SearchField, 입력 중 단일 후보를 제안할 때는 AutoComplete, 정해진 후보 여러 개를 고를 때는 Combobox를 사용하세요. 간단한 고정 목록은 Select가 더 적합합니다.',
    },
    docs: {
      description: {
        component: '검색어 입력, 단일 제안, 다중 선택을 각각 다른 상호작용 계약으로 제공합니다.',
      },
    },
  },
};

export default meta;

const options = ['물류 로봇', '용접 로봇', '서빙 로봇', '방역 로봇'];

export const SearchAndAutocomplete = {
  name: '개요',
  parameters: storyDescription(
    '정확한 목적이 다른 네 가지 입력을 비교합니다. 보이는 라벨, 설명, 키보드 제안, 선택값 표시가 서로 어떻게 다른지 확인하세요.',
  ),
  render: () => (
    <main style={{ display: 'grid', gap: 'var(--space-5)', maxWidth: 760 }}>
      <SearchField label="로봇 검색" helper="Enter를 누르면 현재 검색어를 전송합니다." defaultValue="서빙" placeholder="이름 검색" />
      <AutoComplete label="로봇 제안" helper="입력하면 일치하는 단일 후보를 제안합니다." options={options} defaultValue="물류 로봇" placeholder="이름 입력" />
      <Combobox label="로봇 유형" helper="정해진 후보에서 여러 개를 선택합니다." options={options} defaultValue={['물류 로봇', '서빙 로봇']} />
      <TagInput label="관리 태그" defaultValue={['중요', '검사']} />
    </main>
  ),
};

export const AutocompleteStartIcon = {
  name: '사용법 · 찾는 칸 표시',
  parameters: storyDescription(
    'AutoComplete는 겉모습이 Input과 같아, 값이 채워져 있으면 그 칸에서 목록을 뒤질 수 있다는 사실이 화면에 남지 않습니다(placeholder는 빈 칸에만 보입니다). 여러 입력이 나란히 선 화면에서는 startIcon으로 찾는 칸과 적는 칸을 가르세요.',
  ),
  render: () => (
    <main style={{ display: 'grid', gap: 'var(--space-5)', maxWidth: 520 }}>
      <AutoComplete label="표시 없음" options={options} defaultValue="물류 로봇" />
      <AutoComplete
        label="표시 있음"
        options={options}
        defaultValue="물류 로봇"
        startIcon={<Icon name="search" size={18} />}
      />
    </main>
  ),
};

export const SearchAndAutocompleteStates = {
  name: '상태와 좁은 너비',
  tags: ['!dev'],
  render: () => (
    <main style={{ display: 'grid', gap: 'var(--space-5)', width: 280, maxWidth: '100%' }}>
      <SearchField label="비활성 검색" defaultValue="수정 불가" disabled />
      <SearchField label="읽기 전용 검색" defaultValue="고정 값" readOnly />
      <AutoComplete label="오류 제안" options={options} status="negative" error="목록에서 항목을 선택해 주세요." />
      <AutoComplete label="비활성 제안" options={options} defaultValue="서빙 로봇" disabled />
      <AutoComplete label="빈 제안" options={[]} emptyLabel="제안할 항목이 없습니다." />
      <Combobox label="완료된 선택" options={options} defaultValue={['용접 로봇']} status="positive" helper="선택이 저장되었습니다." />
      <Combobox label="비활성 선택" options={options} defaultValue={['용접 로봇']} disabled />
      <TagInput label="비활성 태그" defaultValue={['중요']} disabled />
    </main>
  ),
};

export const AutocompleteKeyboardContract = {
  name: '제안 키보드 계약',
  tags: ['!dev'],
  render: () => <AutoComplete label="키보드 로봇" options={options} style={{ maxWidth: 360 }} />,
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('[role="combobox"]');
    if (!input) throw new Error('AutoComplete must expose a combobox input.');
    input.focus();
    await userEvent.keyboard('{ArrowDown}');
    if (input.getAttribute('aria-expanded') !== 'true' || !input.getAttribute('aria-activedescendant')) {
      throw new Error('ArrowDown must open the listbox and expose the active option.');
    }
    await userEvent.keyboard('{Enter}');
    if (input.value !== '물류 로봇' || input.getAttribute('aria-expanded') !== 'false') {
      throw new Error('Enter must commit the active option and close the listbox.');
    }
    await userEvent.keyboard('{ArrowDown}{Escape}');
    if (input.getAttribute('aria-expanded') !== 'false') throw new Error('Escape must close the listbox.');
  },
};

export const AutocompleteManualSelectionContract = {
  name: '제안 수동 선택과 결과 안내 계약',
  tags: ['!dev'],
  parameters: storyDescription(
    '타이핑만으로는 활성 옵션이 생기지 않아 Enter가 사용자가 고르지 않은 제안을 확정하지 않는지, 그리고 일치 결과 수가 polite 라이브 리전으로 전달되는지 확인합니다.',
  ),
  render: () => <AutoComplete label="수동 선택 로봇" options={options} style={{ maxWidth: 360 }} />,
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('[role="combobox"]');
    if (!input) throw new Error('AutoComplete must expose a combobox input.');
    const status = canvasElement.querySelector('[role="status"]');
    if (!status) throw new Error('AutoComplete must mount its result live region before the popup opens.');

    input.focus();
    await userEvent.type(input, '로봇');
    await waitFor(() => {
      if (status.textContent.trim() !== '4개 결과') {
        throw new Error(`The match count must be announced politely (got "${status.textContent.trim()}").`);
      }
    });
    if (input.getAttribute('aria-activedescendant')) {
      throw new Error('Typing must not pre-activate an option (APG manual selection).');
    }
    await userEvent.keyboard('{Enter}');
    if (input.value !== '로봇') {
      throw new Error('Enter must not commit a suggestion the user never arrowed to.');
    }

    // An arrow key is what makes an option active — then Enter commits it.
    await userEvent.keyboard('{ArrowDown}');
    if (!input.getAttribute('aria-activedescendant')) {
      throw new Error('ArrowDown must establish the active option.');
    }
    await userEvent.keyboard('{Enter}');
    if (input.value !== '물류 로봇') throw new Error('Enter must commit the arrowed option.');

    await userEvent.clear(input);
    await userEvent.type(input, '없는값');
    await waitFor(() => {
      if (status.textContent.trim() !== '조건에 맞는 항목이 없습니다.') {
        throw new Error('The empty state must be announced through the persistent live region.');
      }
    });
  },
};

export const SearchClearFocusContract = {
  name: '검색 지우기·태그 삭제 포커스 계약',
  tags: ['!dev'],
  parameters: storyDescription(
    '값을 지우거나 태그를 삭제하면 해당 버튼이 사라집니다. 포커스가 body로 떨어지지 않고 다음에 조작할 요소로 옮겨 가는지 확인합니다.',
  ),
  render: () => (
    <main style={{ display: 'grid', gap: 'var(--space-5)', maxWidth: 480 }}>
      <div data-contract="search"><SearchField label="로봇 검색" defaultValue="서빙" /></div>
      <div data-contract="tags"><TagInput defaultValue={['중요', '검사', '보류']} /></div>
    </main>
  ),
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    const searchHost = canvasElement.querySelector('[data-contract="search"]');
    const input = searchHost?.querySelector('input[type="search"]');
    const clear = searchHost?.querySelector('button');
    if (!input || !clear) throw new Error('SearchField must expose an input and a clear action.');
    if (clear.getAttribute('aria-label') !== '로봇 검색 지우기') {
      throw new Error('The clear action must carry a contextual Korean name.');
    }
    await userEvent.click(clear);
    await waitFor(() => {
      if (input.value !== '') throw new Error('Clearing must empty the query.');
      if (doc.activeElement !== input) {
        throw new Error('Clearing unmounts the button, so focus must return to the input, not <body>.');
      }
    });

    const tagHost = canvasElement.querySelector('[data-contract="tags"]');
    const removeButtons = [...(tagHost?.querySelectorAll('button') ?? [])];
    if (removeButtons.length !== 3) throw new Error('TagInput must render one delete button per tag.');
    if (removeButtons[0].getAttribute('aria-label') !== '중요 삭제') {
      throw new Error('Tag delete buttons must be named contextually in Korean, not "remove".');
    }
    removeButtons[0].focus();
    await userEvent.click(removeButtons[0]);
    await waitFor(() => {
      const remaining = [...tagHost.querySelectorAll('button')];
      if (remaining.length !== 2) throw new Error('Deleting a tag must remove its chip.');
      if (doc.activeElement !== remaining[0]) {
        throw new Error('Focus must move to the next tag delete button, not <body>.');
      }
    });

    // Deleting the trailing tag hands focus to the text input.
    const trailing = [...tagHost.querySelectorAll('button')].at(-1);
    trailing.focus();
    await userEvent.click(trailing);
    await waitFor(() => {
      const field = tagHost.querySelector('input');
      if (doc.activeElement !== field) {
        throw new Error('Deleting the last tag must hand focus to the text input.');
      }
    });
  },
};

export const SearchFieldCard = { ...SearchFieldCardStory, name: 'SearchField card parity', tags: ['!dev', 'visual-parity'] };
export const AutoCompleteCard = { ...AutoCompleteCardStory, name: 'AutoComplete card parity', tags: ['!dev', 'visual-parity'] };

function SearchFieldSurfaceRefFixture() {
  const inputRef = React.useRef(null);
  const rootRef = React.useRef(null);
  React.useLayoutEffect(() => {
    inputRef.current?.setAttribute('data-ref-target', 'native-search');
    rootRef.current?.setAttribute('data-root-ref-target', 'search-root');
  }, []);
  return (
    <SearchField
      ref={inputRef}
      rootRef={rootRef}
      label="검색 계약"
      defaultValue="로봇"
      className="contract-search-root"
      inputClassName="contract-native-search"
      classNames={{ control: 'contract-search-control' }}
      styles={{ input: { letterSpacing: '2px' } }}
      vars={{ '--lds-search-field-height': '44px' }}
    />
  );
}

export const SearchFieldSurfaceRefContract = {
  name: 'SearchField surface and ref contract',
  tags: ['!dev'],
  render: () => <SearchFieldSurfaceRefFixture />,
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-root-ref-target="search-root"]');
    const input = canvasElement.querySelector('[data-ref-target="native-search"]');
    const control = root?.querySelector('[data-slot="control"]');
    if (!(input instanceof HTMLInputElement) || input.type !== 'search' || root?.dataset.slot !== 'root') {
      throw new Error('SearchField ref must target the native search input and rootRef must target the field root.');
    }
    if (!root.classList.contains('contract-search-root') || !input.classList.contains('contract-native-search') || !control?.classList.contains('contract-search-control')) {
      throw new Error('SearchField root, native input, and named-part classes must remain separate.');
    }
    if (getComputedStyle(control).height !== '44px' || getComputedStyle(input).letterSpacing !== '2px') {
      throw new Error('SearchField vars and named-part styles must reach their documented targets.');
    }
  },
};

export const SearchSingleFocus = {
  name: '상호작용 · 단일 검색 포커스',
  parameters: storyDescription("레이어로 가져온 포커스 스타일 아래에서 검색 입력과 일반 입력을 함께 사용하는 상황입니다. 검색 칸에는 바깥 표시 하나만 보이고 지우기 버튼과 일반 입력은 각자의 키보드 포커스를 유지하는지 확인하세요."),
  render: () => <div style={{ display: 'grid', gap: 'var(--space-4)', width: 320, maxWidth: '100%' }}>
    <style>{`@layer lds-search-focus-contract { ${focusStyles} }`}</style>
    <SearchField label="자료 검색" defaultValue="로봇" />
    <Input label="일반 입력 비교" defaultValue="로봇" />
  </div>,
  play: async ({ canvasElement }) => {
    const doc = canvasElement.ownerDocument;
    const input = canvasElement.querySelector('input[type="search"]');
    const control = input?.closest('[data-slot="control"]');
    const clear = control?.querySelector('button');
    const genericInput = canvasElement.querySelector('input:not([type="search"])');
    if (!input || !control || !clear || !genericInput) {
      throw new Error('The focus fixture must expose SearchField, its clear action, and a generic Input.');
    }
    const styleOf = (element) => doc.defaultView.getComputedStyle(element);
    const assertSearchFocus = () => {
      const inputStyle = styleOf(input);
      const controlStyle = styleOf(control);
      if (doc.activeElement !== input || inputStyle.outlineStyle !== 'none' || inputStyle.boxShadow !== 'none') {
        throw new Error('The focused native search input must not repeat the outer outline or add a shadow under layered focus CSS.');
      }
      if (controlStyle.outlineStyle !== 'solid' || controlStyle.outlineWidth !== '2px' || controlStyle.outlineOffset !== '0px' || controlStyle.boxShadow !== 'none') {
        throw new Error('SearchField must show one solid 2px outer indicator without a shadow.');
      }
    };
    await userEvent.click(input);
    await waitFor(assertSearchFocus);
    await userEvent.tab({ shift: true });
    await userEvent.tab();
    await waitFor(assertSearchFocus);

    await userEvent.tab();
    await waitFor(() => {
      const clearStyle = styleOf(clear);
      if (doc.activeElement !== clear || !clear.matches(':focus-visible') || clearStyle.outlineStyle !== 'solid' || clearStyle.outlineWidth !== '2px') {
        throw new Error('The clear button must retain its independent visible keyboard outline.');
      }
    });
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      if (input.value !== '' || clear.isConnected || doc.activeElement !== input) {
        throw new Error('Activating clear must remove the button and return focus to the empty search input.');
      }
      assertSearchFocus();
    });

    await userEvent.tab();
    await waitFor(() => {
      const genericStyle = styleOf(genericInput);
      const genericControl = genericInput.closest('[data-slot="control"]');
      const genericControlStyle = genericControl && styleOf(genericControl);
      if (doc.activeElement !== genericInput || !genericInput.matches(':focus-visible') || genericStyle.outlineStyle !== 'none' || genericStyle.boxShadow !== 'none' || genericControlStyle?.outlineStyle !== 'solid' || genericControlStyle.outlineWidth !== '2px' || genericControlStyle.boxShadow !== 'none') {
        throw new Error('The generic Input must keep keyboard focus with one solid 2px outer control indicator and no native outline or shadow under layered focus CSS.');
      }
    });
  },
};
