const WelcomeMessage = ({ todoItems }) => {
  return todoItems.length === 0 &&<p className="text-4xl font-medium m-12 select-none">Enjoy your day</p>
}

export default WelcomeMessage;