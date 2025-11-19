const WebLinks = ({ link, text }: { link: string; text: string }) => {
  return (
    <p className="border hover:rounded-md border-slate-400 p-1 hover:text-black hover:bg-white hover:border-slate-700">
      <a href={link} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    </p>
  );
};

export default WebLinks;
