import { fireEvent, render, screen } from "@testing-library/react-native";

import { Button } from "@/shared/components/common/Button";

jest.mock("@/shared/i18n/I18nUtils", () => ({ isRTL: () => false }));

describe("Button", () => {
  it("renders its label and calls onPress when tapped", async () => {
    const onPress = jest.fn();
    await render(<Button btnText="Checkout" onPress={onPress} />);

    fireEvent.press(screen.getByText("Checkout"));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("hides the label while loading", async () => {
    await render(<Button btnText="Checkout" onPress={jest.fn()} isLoading />);

    expect(screen.queryByText("Checkout")).toBeNull();
  });

  it("does not call onPress when disabled", async () => {
    const onPress = jest.fn();
    await render(<Button btnText="Checkout" onPress={onPress} disabled />);

    fireEvent.press(screen.getByText("Checkout"));

    expect(onPress).not.toHaveBeenCalled();
  });
});
