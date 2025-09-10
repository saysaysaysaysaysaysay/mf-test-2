// Маппинг ошибок с errorCodes.
// Должно быть согласовано с бекендом, на стадии проектирования API
// Это пример, у вас будут другие

export const errorsMapping: Record<string, string> = {
  AUTH__INCORRECT_CREDENTIALS: 'Неверное имя пользователя или пароль.',
  ITEMS__ITEM_NOT_FOUND: 'Элемент не найден.',
};

export const messageFromErrorCode = (
  errorCode: string,
  mapping: Record<string, string>,
): string | undefined => mapping[errorCode];
