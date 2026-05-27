import { differenceInYears, isValid, parse } from 'date-fns'

const BIRTHDAY_FORMAT = 'dd-MM-yyyy'

export function calculateAge(birthDay: string, currentDate = new Date()) {
  const parsedBirthDay = parse(birthDay, BIRTHDAY_FORMAT, new Date())

  if (!isValid(parsedBirthDay)) {
    return 0
  }

  return differenceInYears(currentDate, parsedBirthDay)
}
