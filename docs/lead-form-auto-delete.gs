/**
 * 사용 의향 구글폼 응답 자동 삭제 (Google Apps Script)
 *
 * 설치 방법
 * 1. 구글폼 편집 화면 > 점 3개 메뉴 > 스크립트 편집기를 엽니다.
 * 2. 이 파일 내용을 붙여넣고 저장합니다.
 * 3. installTrigger 함수를 한 번 실행하고 권한을 승인합니다. (매일 자동 실행 등록)
 * 4. deleteOldResponses 함수를 한 번 직접 실행해 오류가 없는지 확인합니다.
 *
 * 개인정보 처리방침의 "접수일로부터 90일 후 자동 삭제"는 이 스크립트가 등록된 뒤에만 사실입니다.
 * 2026-12-03 설치 완료 (매일 실행 트리거 등록, 시험 실행 정상).
 */
var RETENTION_DAYS = 90

// 보유 기간이 지난 응답을 폼과 연결 시트에서 삭제합니다.
function deleteOldResponses() {
  var cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000)
  var form = FormApp.getActiveForm()

  // 연결 시트가 있으면 먼저 지운다 (폼 응답을 지워도 시트 행은 남기 때문)
  // 연결 시트가 없으면 getDestinationId가 예외를 던지므로 건너뛴다
  var spreadsheetId = null
  try {
    spreadsheetId = form.getDestinationId()
  } catch (e) {
    spreadsheetId = null
  }
  if (spreadsheetId) {
    var sheets = SpreadsheetApp.openById(spreadsheetId).getSheets()
    sheets.forEach(function (sheet) {
      var rows = sheet.getLastRow()
      // 1행은 머리글, A열은 타임스탬프. 아래에서 위로 지워 행 번호 밀림을 피한다
      for (var row = rows; row >= 2; row--) {
        var stamp = sheet.getRange(row, 1).getValue()
        if (stamp instanceof Date && stamp < cutoff) {
          sheet.deleteRow(row)
        }
      }
    })
  }

  form.getResponses().forEach(function (response) {
    if (response.getTimestamp() < cutoff) {
      form.deleteResponse(response.getId())
    }
  })
}

// 매일 한 번 실행되도록 트리거를 등록합니다. (중복 등록 방지 포함)
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'deleteOldResponses') {
      ScriptApp.deleteTrigger(trigger)
    }
  })
  ScriptApp.newTrigger('deleteOldResponses').timeBased().everyDays(1).create()
}
