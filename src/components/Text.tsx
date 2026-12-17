import React from 'react';
import {
  StyleSheet, Text as RNText, TextInput as RNTextInput, TextInputProps, TextProps, TextStyle,
} from 'react-native';
import { fontFor } from '../lib/fonts';

// Bruk disse i stedet for Text og TextInput fra react-native, slik at all tekst får appens skrift.
// Hver tykkelse er en egen skriftfil. Derfor oversettes fontWeight til riktig fil.
function withFont(style: TextProps['style'] | TextInputProps['style']): TextStyle {
  const { fontWeight, ...rest } = StyleSheet.flatten(style as TextStyle) ?? {};
  return { fontFamily: fontFor(fontWeight), ...rest };
}

export function Text({ style, ...rest }: TextProps) {
  return <RNText {...rest} style={withFont(style)} />;
}

// minWidth 0 lar feltene krympe i nettleseren når to står ved siden av hverandre.
export function TextInput({ style, ...rest }: TextInputProps) {
  return <RNTextInput {...rest} style={[{ minWidth: 0 }, withFont(style)]} />;
}
