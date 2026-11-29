import { up1ChoiceMock, up1ChoiceTranslation, up1ChoiceSolutions, up1ChoiceSolutionTranslations } from './mock-up1-choice';
import { up2ChoiceMock, up2ChoiceTranslation, up2ChoiceSolutions, up2ChoiceSolutionTranslations } from './mock-up2-choice';
import { up1EssayMock, up2EssayMock, up12EssaySolutions, up12EssayMockTranslations, up12EssaySolutionTranslations } from './mock-up12-essays';

export const up12MockExams = [up1ChoiceMock, up1EssayMock, up2ChoiceMock, up2EssayMock];
export const up12MockTranslations = {
  [up1ChoiceMock.id]: up1ChoiceTranslation,
  [up2ChoiceMock.id]: up2ChoiceTranslation,
  ...up12EssayMockTranslations,
};
export const up12MockSolutions = [...up1ChoiceSolutions, ...up2ChoiceSolutions, ...up12EssaySolutions];
export const up12MockSolutionTranslations = {
  ...up1ChoiceSolutionTranslations,
  ...up2ChoiceSolutionTranslations,
  ...up12EssaySolutionTranslations,
};
