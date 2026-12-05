import { STAGES } from '../constants/stages'
import StageColumn from '../components/StageColumn'
import AddApplicationForm from '../components/AddApplicationForm'
import { useApplications } from '../hooks/useApplications'

export default function BoardPage() {
  const { applications, addApplication, resetApplications } = useApplications()

  function handleReset() {
    if (window.confirm('Reset to sample data? Your changes will be lost.')) {
      resetApplications()
    }
  }

  return (
    <>
      <div className="board-toolbar">
        <AddApplicationForm onAdd={addApplication} />
        <button className="reset" onClick={handleReset}>
          Reset sample data
        </button>
      </div>
      <div className="board">
        {STAGES.map((stage) => (
          <StageColumn
            key={stage.key}
            label={stage.label}
            applications={applications.filter((a) => a.stage === stage.key)}
          />
        ))}
      </div>
    </>
  )
}
