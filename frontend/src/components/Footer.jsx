import React from "react"

const Footer = ({completedTasksCount = 0, activeTasksCount = 0}) => {
  return <>
    {completedTasksCount + activeTasksCount > 0 && (
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          {
            completedTasksCount > 0 && (
              <>
                🎊 Excellent work! You have successfully completed the {completedTasksCount} task. 
                {
                  activeTasksCount > 0 && ` Keep going! You have ${activeTasksCount} tasks remaining to complete!`
                }
              </>
            )
          }

          {completedTasksCount === 0 && activeTasksCount > 0 && (
            <>
              🚀 Get started! You have {activeTasksCount} tasks to complete. 
            </>
          )}
        </p>
      </div>
    )}
  </>
};

export default Footer;