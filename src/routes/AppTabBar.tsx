import React from 'react';

import {UserTypeEnum} from '@enums';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {useAuthCredentials} from '@services';

import {
  Box,
  BoxProps,
  Icon,
  Text,
  TextProps,
  TouchableOpacityBox,
  TouchableOpacityBoxProps,
} from '@components';
import {useAppSafeArea} from '@hooks';
import {$shadowProps} from '@theme';

import {
  AppTabBottomTabParamList,
  AppTabBottomTabParamListVolunteer,
} from './AppTabNavigator';
import {
  mapOngScreenToProps,
  mapVolunterScreenToProps,
} from './mapScreenToProps';

export function AppTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const {bottom} = useAppSafeArea();
  const {authCredentials} = useAuthCredentials();
  return (
    <Box {...$boxWrapper} style={[{paddingBottom: bottom}, $shadowProps]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];

        const tabOngItem =
          mapOngScreenToProps[route.name as keyof AppTabBottomTabParamList];
        const tabVolunterItem =
          mapVolunterScreenToProps[
            route.name as keyof AppTabBottomTabParamListVolunteer
          ];

        const tabItem =
          authCredentials?.userType === UserTypeEnum.ONG
            ? tabOngItem
            : tabVolunterItem;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacityBox
            key={route.key}
            {...$itemWrapper}
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{flex: 1}}>
            <Icon
              color={isFocused ? 'primary' : 'backgroundContrast'}
              name={tabItem.icon.focused}
            />
            <Text
              {...$label}
              color={isFocused ? 'primary' : 'backgroundContrast'}>
              {tabItem.label}
            </Text>
          </TouchableOpacityBox>
        );
      })}
    </Box>
  );
}

const $label: TextProps = {
  semiBold: true,
  mt: 's4',
  preset: 'paragraphCaption',
};

const $itemWrapper: TouchableOpacityBoxProps = {
  activeOpacity: 1,
  alignItems: 'center',
  accessibilityRole: 'button',
};

const $boxWrapper: BoxProps = {
  pt: 's12',
  backgroundColor: 'background',
  flexDirection: 'row',
};
